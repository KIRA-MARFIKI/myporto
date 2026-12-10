import http.server
import os
import posixpath
import socketserver
import urllib.parse

HOST = "127.0.0.1"
PORT = 5500
ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

CSP_HEADER = (
    "default-src 'self'; "
    "script-src 'self' https://cdnjs.cloudflare.com; "
    "style-src 'self' https://fonts.googleapis.com; "
    "style-src-attr 'unsafe-inline'; "
    "font-src 'self' https://fonts.gstatic.com; "
    "img-src 'self' data:; "
    "media-src 'self'; "
    "connect-src 'self' https://api.web3forms.com; "
    "form-action 'self' https://api.web3forms.com; "
    "base-uri 'self'; "
    "object-src 'none'; "
    "frame-ancestors 'none'"
)

BLOCKED_TOP_SEGMENTS = {
    "dev",
    "informasi.md",
    "_headers",
    "vercel.json",
    "live_server.py",
}


class ReusableTCPServer(socketserver.ThreadingTCPServer):
    allow_reuse_address = True
    daemon_threads = True


class HardenedStaticHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT_DIR, **kwargs)

    def end_headers(self):
        self.send_header("Content-Security-Policy", CSP_HEADER)
        self.send_header("X-Frame-Options", "DENY")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Referrer-Policy", "strict-origin-when-cross-origin")
        self.send_header(
            "Permissions-Policy",
            "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()",
        )
        self.send_header("Cross-Origin-Opener-Policy", "same-origin")
        self.send_header("Cross-Origin-Resource-Policy", "same-origin")
        super().end_headers()

    def list_directory(self, path):
        self.send_error(403, "Directory listing is disabled")
        return None

    def _is_blocked_path(self, raw_path):
        parsed = urllib.parse.urlsplit(raw_path).path
        normalized = posixpath.normpath(urllib.parse.unquote(parsed))
        segments = [seg for seg in normalized.split("/") if seg]
        if not segments:
            return False
        if segments[0] in BLOCKED_TOP_SEGMENTS:
            return True
        return any(seg.startswith(".") for seg in segments)

    def do_GET(self):
        parsed = urllib.parse.urlsplit(self.path)
        if parsed.path in ("", "/"):
            self.path = "/index.html"
        elif self._is_blocked_path(self.path):
            self.send_error(404, "Not found")
            return
        return super().do_GET()

    def do_HEAD(self):
        parsed = urllib.parse.urlsplit(self.path)
        if parsed.path in ("", "/"):
            self.path = "/index.html"
        elif self._is_blocked_path(self.path):
            self.send_error(404, "Not found")
            return
        return super().do_HEAD()


if __name__ == "__main__":
    with ReusableTCPServer((HOST, PORT), HardenedStaticHandler) as httpd:
        print(f"Serving {ROOT_DIR} securely at http://{HOST}:{PORT}")
        httpd.serve_forever()
