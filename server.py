from email import message
from flask import Flask, request, jsonify
from flask_cors import CORS
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
import os
from dotenv import load_dotenv
from functools import wraps
from api_logging import init_db, log_request, get_logs, clear_logs

# Load environment variables from .env file
load_dotenv()

app = Flask(__name__)
CORS(app)  # Enable CORS for frontend requests

# Initialize logging database
init_db()

# Email configuration
GMAIL_EMAIL = os.getenv("GMAIL_EMAIL", "")
GMAIL_APP_PASSWORD = os.getenv("GMAIL_APP_PASSWORD", "")
EMAIL_TO = os.getenv("RECIPIENT_EMAIL", "")
ADMIN_TOKEN = os.getenv("ADMIN_TOKEN", "")

# Middleware to log all requests


@app.before_request
def log_incoming_request():
    """Log incoming request details."""
    user_agent = request.headers.get("User-Agent", "Unknown")
    ip_address = request.remote_addr
    path = request.path
    method = request.method

    log_request(path, method, user_agent, ip_address)

# Auth decorator for admin endpoints


def require_admin_token(f):
    @wraps(f)
    def decorated_function(*args, **kwargs):
        auth_header = request.headers.get("Authorization", "")
        if not auth_header.startswith("Bearer "):
            return jsonify({"error": "Unauthorized: missing or invalid token"}), 401

        token = auth_header[7:]  # Remove "Bearer " prefix
        if token != ADMIN_TOKEN or not ADMIN_TOKEN:
            return jsonify({"error": "Unauthorized: invalid token"}), 401

        return f(*args, **kwargs)
    return decorated_function


@app.route("/api/send-email", methods=["POST"])
def send_email():
    """Handle email submissions from the contact form"""
    try:
        data = request.json
        name = data.get("name", "").strip()
        email = data.get("email", "").strip()
        message_text = data.get("message", "").strip()
        print(
            f"Received email request: name={name}, email={email}, message={message_text[:30]}...")
        # Validate inputs
        if not name or not email or not message_text:
            return jsonify({"error": "Missing required fields"}), 400

        if not GMAIL_APP_PASSWORD:
            return jsonify({"error": "Email service not configured. Check .env file"}), 500

        # Create email message
        msg = MIMEMultipart()
        msg["From"] = GMAIL_EMAIL
        msg["To"] = EMAIL_TO
        msg["Subject"] = f"Contract from Portfolio {name}"

        # Email body
        body = f"""
You have been contacted from your portfolio!

Name: {name}
Email: {email}
Message:
{message_text}

---
This email was sent from your portfolio website's contact form.
"""

        msg.attach(MIMEText(body, "plain"))

        # Send email via Gmail SMTP
        with smtplib.SMTP_SSL("smtp.gmail.com", 465) as server:
            server.login(GMAIL_EMAIL, GMAIL_APP_PASSWORD)
            server.send_message(msg)

        return jsonify({"success": True, "message": "Email sent successfully"}), 200

    except smtplib.SMTPAuthenticationError:
        return jsonify({"error": "Authentication failed. Check your email and app password"}), 401
    except smtplib.SMTPException as e:
        return jsonify({"error": f"SMTP error: {str(e)}"}), 500
    except Exception as e:
        print(f"Error sending email: {str(e)}")
        return jsonify({"error": "Failed to send email"}), 500


@app.route("/api/logs", methods=["GET"])
@require_admin_token
def get_request_logs():
    """Retrieve request logs with pagination and filtering."""
    try:
        limit = request.args.get("limit", 50, type=int)
        offset = request.args.get("offset", 0, type=int)

        # Build filters
        filters = {}
        if request.args.get("device_type"):
            filters["device_type"] = request.args.get("device_type")
        if request.args.get("ip_address"):
            filters["ip_address"] = request.args.get("ip_address")
        if request.args.get("country"):
            filters["country"] = request.args.get("country")
        if request.args.get("date_from"):
            filters["date_from"] = request.args.get("date_from")
        if request.args.get("date_to"):
            filters["date_to"] = request.args.get("date_to")

        logs, total_count = get_logs(
            limit=limit, offset=offset, filters=filters if filters else None)

        return jsonify({
            "logs": logs,
            "total": total_count,
            "limit": limit,
            "offset": offset
        }), 200
    except Exception as e:
        print(f"Error retrieving logs: {e}")
        return jsonify({"error": "Failed to retrieve logs"}), 500


@app.route("/api/logs/clear", methods=["POST"])
@require_admin_token
def clear_request_logs():
    """Clear all request logs."""
    try:
        success = clear_logs()
        if success:
            return jsonify({"success": True, "message": "Logs cleared successfully"}), 200
        else:
            return jsonify({"error": "Failed to clear logs"}), 500
    except Exception as e:
        print(f"Error clearing logs: {e}")
        return jsonify({"error": "Failed to clear logs"}), 500


@app.route("/health", methods=["GET"])
def health_check():
    """Health check endpoint"""
    return jsonify({"status": "ok"}), 200


if __name__ == "__main__":
    # Run on port 5000
    app.run(debug=True, host="0.0.0.0", port=5000)
