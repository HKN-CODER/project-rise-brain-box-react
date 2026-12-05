import json
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from time import time
import csv
from pathlib import Path


class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        if self.path != "/markets":
            self.send_error(404)
            return

        csv_path = Path(__file__).with_name("markets.csv")

        with csv_path.open(newline="", encoding="utf-8") as file:
            markets = list(csv.DictReader(file))
        body = json.dumps(markets).encode("utf-8")

        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.send_header("Access-Control-Allow-Origin", "http://localhost:5174")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)


ThreadingHTTPServer(("127.0.0.1", 8000), Handler).serve_forever()