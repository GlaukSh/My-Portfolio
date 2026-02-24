import smtplib
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

GMAIL_EMAIL = os.getenv("GMAIL_EMAIL", "")
GMAIL_APP_PASSWORD = os.getenv("GMAIL_APP_PASSWORD", "")

print("=" * 60)
print("Gmail SMTP Connection Test")
print("=" * 60)

# Check if credentials are loaded
print(f"\n[OK] Email: {GMAIL_EMAIL}")
print(
    f"[OK] App Password: {'*' * 8}{'*' * 8} ({len(GMAIL_APP_PASSWORD)} chars)")

if not GMAIL_EMAIL or not GMAIL_APP_PASSWORD:
    print("\n[ERROR] Missing email or app password in .env file")
    exit(1)

# Test SMTP connection
print("\n[TEST] Testing SMTP connection to Gmail...")
try:
    with smtplib.SMTP_SSL("smtp.gmail.com", 465) as server:
        print("[OK] Connected to smtp.gmail.com:465")

        # Test login
        server.login(GMAIL_EMAIL, GMAIL_APP_PASSWORD)
        print("[OK] Successfully authenticated with Gmail")

        print("\n[SUCCESS] SMTP Connection Successful!")
        print("Your backend is ready to send emails.")

except smtplib.SMTPAuthenticationError as e:
    print(f"\n[FAILED] SMTP Authentication Failed:")
    print(f"   Error: {str(e)}")
    print("\n   Possible causes:")
    print("   1. App password is incorrect")
    print("   2. 2-Factor Authentication not enabled")
    print("   3. Gmail account doesn't have app passwords enabled")
    print("\n   Solution:")
    print("   - Go to https://myaccount.google.com/apppasswords")
    print("   - Re-generate the app password")
    print("   - Update .env file with exact password (including spaces)")
    print("   - Restart the server")

# except smtplib.SMTPException as e:
#     print(f"\n[FAILED] SMTP Error:")
#     print(f"   Error: {str(e)}")
#     print("\n   This might be a network issue or Gmail maintenance")

# except Exception as e:
#     print(f"\n[FAILED] Unexpected Error:")
#     print(f"   Error: {str(e)}")

# print("\n" + "=" * 60)
