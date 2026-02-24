# Python Backend Setup Guide

## Overview

Your portfolio now uses a Python Flask backend to send emails. This eliminates the need for third-party services.

## Prerequisites

- Python 3.8+ installed
- Gmail account (for sending emails)

## Step 1: Install Python Dependencies

```bash
cd c:\Users\Admin\Desktop\webi
pip install -r requirements.txt
```

This installs:

- Flask (web framework)
- Flask-CORS (enables frontend-backend communication)
- python-dotenv (loads environment variables)

## Step 2: Generate Gmail App Password

Since you'll use your Gmail account to send emails, you need to create an **App Password** (more secure than your actual Gmail password).

### Steps to Generate App Password:

1. **Enable 2-Factor Authentication (if not already enabled):**
   - Go to https://myaccount.google.com/security
   - Under "How you sign in to Google", enable "2-Step Verification"
   - Follow the prompts

2. **Generate App Password:**
   - Go to https://myaccount.google.com/apppasswords
   - If you don't see this option, make sure 2FA is enabled first
   - Select:
     - App: **Mail**
     - Device: **Windows Computer** (or your device)
   - Click "Generate"
   - Google will show a 16-character password like: `abcd efgh ijkl mnop`
   - **Copy this password** (you'll use it in the next step)

## Step 3: Configure Environment Variables

Open the `.env` file in your project and add:

```env
GMAIL_EMAIL=glaukshabani7@gmail.com
GMAIL_APP_PASSWORD=abcd efgh ijkl mnop
FLASK_ENV=development
FLASK_DEBUG=True
```

**⚠️ Important:**

- Paste the 16-character app password exactly as Google gave it
- Keep `.env` file private - never commit it to Git
- It's already in `.gitignore` by default

## Step 4: Run the Backend Server

```bash
python server.py
```

You should see:

```
 * Running on http://127.0.0.1:5000
 * Press CTRL+C to quit
```

✅ Backend is now running on port 5000

## Step 5: Run Frontend (in another terminal)

```bash
npm run dev
```

Frontend runs on port 5173

## Step 6: Test the Contact Form

1. Open http://localhost:5173
2. Scroll to the Contact section
3. Fill in the form (Name, Email, Message)
4. Click "Send Message"
5. You should receive an email at glaukshabani7@gmail.com with the message

## Troubleshooting

### "Authentication failed" Error

- Double-check the 16-character app password in `.env`
- Make sure 2FA is enabled on your Gmail account
- Generate a new app password and try again

### "Email service not configured" Error

- `.env` file is missing or not loaded
- Restart Python server: `python server.py`

### Frontend can't reach backend

- Make sure backend is running on port 5000
- Check that Flask shows "Running on http://127.0.0.1:5000"
- Check browser console for CORS errors

### Port 5000 already in use

```bash
# Windows - Find and kill the process
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Or change port in server.py and update ContactSection.tsx
```

## File Locations Reference

- **Backend code:** `c:\Users\Admin\Desktop\webi\server.py`
- **Environment config:** `c:\Users\Admin\Desktop\webi\.env`
- **Python dependencies:** `c:\Users\Admin\Desktop\webi\requirements.txt`
- **Frontend config:** `c:\Users\Admin\Desktop\webi\src\components\ContactSection.tsx` (line 25)

## Production Deployment

When deploying to production:

1. Set `FLASK_ENV=production` in `.env`
2. Use a production WSGI server (Gunicorn):
   ```bash
   pip install gunicorn
   gunicorn server:app
   ```
3. Update ContactSection.tsx to use your actual backend URL (not localhost)
4. Keep `.env` file secure on your server (use environment variables instead)

## Security Notes

- ✅ App passwords are more secure than storing your actual Gmail password
- ✅ Flask-CORS limits requests to your frontend origin
- ✅ `.env` is in `.gitignore` - never committed to Git
- ✅ Emails are sent through Gmail's encrypted SMTP service

## Support

If you need help:

1. Check the error message in the terminal
2. Review the "Troubleshooting" section above
3. Make sure both servers are running (Flask on 5000, Vite on 5173)
