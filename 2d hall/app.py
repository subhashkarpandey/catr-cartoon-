import http.server
import socketserver
import subprocess
import os
import shutil

PORT = 8080
DIRECTORY = os.path.dirname(os.path.abspath(__file__))

class CustomHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

    def end_headers(self):
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Cache-Control', 'no-cache, no-store, must-revalidate')
        super().end_headers()

def open_as_mobile_app(url):
    # Chrome ya Edge ko App Mode (bina address bar ke) mein kholne ke liye
    browsers = [
        r"C:\Program Files\Google\Chrome\Application\chrome.exe",
        r"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe",
        r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
        r"C:\Program Files\Microsoft\Edge\Application\msedge.exe",
    ]
    for b in browsers:
        if os.path.exists(b):
            subprocess.Popen([b, f"--app={url}", "--window-size=412,880"])
            return True
    return False

if __name__ == "__main__":
    os.chdir(DIRECTORY)
    with socketserver.ThreadingTCPServer(("127.0.0.1", PORT), CustomHandler) as httpd:
        url = f"http://127.0.0.1:{PORT}/index.html"
        print(f"ToonCraft Mobile App khul raha hai: {url}")
        print("App band karne ke liye is window ko close karein ya Ctrl+C dabayein.")
        open_as_mobile_app(url)
        httpd.serve_forever()
        