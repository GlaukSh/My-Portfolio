import sqlite3
import json
import os
from datetime import datetime
from flask import request
import requests
from user_agents import parse

# Database path
LOG_DB_PATH = os.getenv("LOG_DB_PATH", "logs/requests.sqlite")


def init_db():
    """Initialize SQLite database with request logs table."""
    os.makedirs(os.path.dirname(LOG_DB_PATH) or ".", exist_ok=True)
    conn = sqlite3.connect(LOG_DB_PATH)
    cursor = conn.cursor()
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS request_logs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            timestamp TEXT NOT NULL,
            path TEXT NOT NULL,
            method TEXT NOT NULL,
            user_agent TEXT,
            device_type TEXT,
            browser TEXT,
            os TEXT,
            ip_address TEXT NOT NULL,
            location TEXT,
            country TEXT,
            city TEXT,
            status_code INTEGER
        )
    """)
    conn.commit()
    conn.close()


def get_device_info(user_agent_string):
    """Parse User-Agent string to extract device type, browser, and OS."""
    try:
        ua = parse(user_agent_string)
        device_type = ua.device.family or "Unknown"
        browser = ua.browser.family or "Unknown"
        os_name = ua.os.family or "Unknown"
        return device_type, browser, os_name
    except Exception as e:
        print(f"Error parsing UA: {e}")
        return "Unknown", "Unknown", "Unknown"


def get_location_from_ip(ip_address):
    """Fetch geolocation data from ip-api.com."""
    if ip_address in ["127.0.0.1", "::1", "localhost"]:
        return "Local", "Local", "Local"

    try:
        response = requests.get(
            f"http://ip-api.com/json/{ip_address}",
            timeout=3
        )
        if response.status_code == 200:
            data = response.json()
            if data.get("status") == "success":
                return data.get("city", "Unknown"), data.get("country", "Unknown"), data.get("regionName", "Unknown")
    except Exception as e:
        print(f"Error fetching geolocation: {e}")

    return "Unknown", "Unknown", "Unknown"


def log_request(path, method, user_agent_string, ip_address, status_code=200):
    """Log a request to the database."""
    try:
        device_type, browser, os_name = get_device_info(user_agent_string)
        city, country, region = get_location_from_ip(ip_address)
        location = f"{city}, {region}"

        conn = sqlite3.connect(LOG_DB_PATH)
        cursor = conn.cursor()
        cursor.execute("""
            INSERT INTO request_logs 
            (timestamp, path, method, user_agent, device_type, browser, os, ip_address, location, country, city, status_code)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            datetime.utcnow().isoformat(),
            path,
            method,
            user_agent_string,
            device_type,
            browser,
            os_name,
            ip_address,
            location,
            country,
            city,
            status_code
        ))
        conn.commit()
        conn.close()
        print(f"Logged request: {method} {path} from {ip_address}")
    except Exception as e:
        print(f"Error logging request: {e}")


def get_logs(limit=50, offset=0, filters=None):
    """Retrieve logs from database with optional filters."""
    try:
        conn = sqlite3.connect(LOG_DB_PATH)
        conn.row_factory = sqlite3.Row
        cursor = conn.cursor()

        query = "SELECT * FROM request_logs WHERE 1=1"
        params = []

        if filters:
            if filters.get("device_type"):
                query += " AND device_type = ?"
                params.append(filters["device_type"])
            if filters.get("ip_address"):
                query += " AND ip_address = ?"
                params.append(filters["ip_address"])
            if filters.get("country"):
                query += " AND country = ?"
                params.append(filters["country"])
            if filters.get("date_from"):
                query += " AND timestamp >= ?"
                params.append(filters["date_from"])
            if filters.get("date_to"):
                query += " AND timestamp <= ?"
                params.append(filters["date_to"])

        query += " ORDER BY timestamp DESC LIMIT ? OFFSET ?"
        params.extend([limit, offset])

        cursor.execute(query, params)
        logs = [dict(row) for row in cursor.fetchall()]

        # Get total count
        count_query = "SELECT COUNT(*) as count FROM request_logs WHERE 1=1"
        count_params = []
        if filters:
            if filters.get("device_type"):
                count_query += " AND device_type = ?"
                count_params.append(filters["device_type"])
            if filters.get("ip_address"):
                count_query += " AND ip_address = ?"
                count_params.append(filters["ip_address"])
            if filters.get("country"):
                count_query += " AND country = ?"
                count_params.append(filters["country"])
            if filters.get("date_from"):
                count_query += " AND timestamp >= ?"
                count_params.append(filters["date_from"])
            if filters.get("date_to"):
                count_query += " AND timestamp <= ?"
                count_params.append(filters["date_to"])

        cursor.execute(count_query, count_params)
        total_count = cursor.fetchone()["count"]

        conn.close()
        return logs, total_count
    except Exception as e:
        print(f"Error retrieving logs: {e}")
        return [], 0


def clear_logs():
    """Clear all request logs."""
    try:
        conn = sqlite3.connect(LOG_DB_PATH)
        cursor = conn.cursor()
        cursor.execute("DELETE FROM request_logs")
        conn.commit()
        conn.close()
        return True
    except Exception as e:
        print(f"Error clearing logs: {e}")
        return False
