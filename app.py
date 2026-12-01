"""Local Python backend and static server for Sumanth Bandla's portfolio."""

from __future__ import annotations

import json
import os
import re
import threading
import time
from datetime import datetime, timezone
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlsplit


ROOT = Path(__file__).resolve().parent
DATA_DIR = Path(os.environ.get("PORTFOLIO_DATA_DIR", ROOT / ".private_data")).expanduser()
MESSAGE_FILE = DATA_DIR / "messages.jsonl"
MAX_BODY_BYTES = 12_000
RATE_LIMIT_WINDOW = 60
RATE_LIMIT_COUNT = 5
EMAIL_RE = re.compile(r"^[^\s@]+@[^\s@]+\.[^\s@]+$")
rate_lock = threading.Lock()
message_lock = threading.Lock()
recent_requests: dict[str, list[float]] = {}


class PortfolioHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def log_message(self, fmt: str, *args) -> None:
        print(f"[{self.log_date_time_string()}] {self.address_string()} {fmt % args}")

    def _send_json(self, status: int, payload: dict) -> None:
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self) -> None:
        path = unquote(urlsplit(self.path).path)
        if path == "/api/health":
            self._send_json(200, {"status": "ok", "service": "sumanth-portfolio-python"})
            return
        if path.startswith("/.private_data"):
            self.send_error(404)
            return
        super().do_GET()

    def _within_rate_limit(self) -> bool:
        now = time.monotonic()
        client = self.client_address[0]
        with rate_lock:
            recent = [stamp for stamp in recent_requests.get(client, []) if now - stamp < RATE_LIMIT_WINDOW]
            if len(recent) >= RATE_LIMIT_COUNT:
                recent_requests[client] = recent
                return False
            recent.append(now)
            recent_requests[client] = recent
            return True

    def do_POST(self) -> None:
        if urlsplit(self.path).path != "/api/contact":
            self._send_json(404, {"error": "Endpoint not found."})
            return

        origin = self.headers.get("Origin")
        host = self.headers.get("Host")
        if origin and urlsplit(origin).netloc != host:
            self._send_json(403, {"error": "Cross-origin requests are not accepted."})
            return

        try:
            content_length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            content_length = 0
        if content_length <= 0 or content_length > MAX_BODY_BYTES:
            self._send_json(413, {"error": "The submitted message is too large."})
            return

        try:
            payload = json.loads(self.rfile.read(content_length))
        except (json.JSONDecodeError, UnicodeDecodeError):
            self._send_json(400, {"error": "Please submit a valid message."})
            return
        if not isinstance(payload, dict):
            self._send_json(400, {"error": "Please submit a valid message."})
            return

        # The hidden honeypot catches simple automated submissions.
        if str(payload.get("website", "")).strip():
            self._send_json(200, {"message": "Thanks. Your message has been received."})
            return

        name = str(payload.get("name", "")).strip()
        email = str(payload.get("email", "")).strip()
        message = str(payload.get("message", "")).strip()
        if not name or len(name) > 80:
            self._send_json(400, {"error": "Enter your name (up to 80 characters)."})
            return
        if len(email) > 254 or not EMAIL_RE.fullmatch(email):
            self._send_json(400, {"error": "Enter a valid email address."})
            return
        if len(message) < 10 or len(message) > 5000:
            self._send_json(400, {"error": "Your message must be between 10 and 5,000 characters."})
            return
        if not self._within_rate_limit():
            self._send_json(429, {"error": "Please wait a minute before sending another message."})
            return

        record = {
            "received_at": datetime.now(timezone.utc).isoformat(),
            "name": name,
            "email": email,
            "message": message,
        }
        try:
            DATA_DIR.mkdir(parents=True, exist_ok=True)
            with message_lock, MESSAGE_FILE.open("a", encoding="utf-8") as output:
                output.write(json.dumps(record, ensure_ascii=False) + "\n")
        except OSError:
            self._send_json(500, {"error": "The message could not be saved. Please try again later."})
            return

        self._send_json(201, {"message": "Thanks. Your message has been saved on this server."})


def main() -> None:
    host = os.environ.get("HOST", "127.0.0.1")
    port = int(os.environ.get("PORT", "8000"))
    server = ThreadingHTTPServer((host, port), PortfolioHandler)
    print(f"Portfolio running at http://{host}:{port}")
    print("Contact API: POST /api/contact | Health: GET /api/health")
    print(f"Messages are stored in: {MESSAGE_FILE}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopping portfolio server…")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
