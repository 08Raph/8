import functools, http.server, os, sys, threading
import webview

root = getattr(sys, "_MEIPASS", os.path.dirname(os.path.abspath(__file__)))
handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=root)

class Quiet(handler.func):
    def log_message(self, *args):
        pass

# Fixed port: the saved library is tied to this address.
server = http.server.ThreadingHTTPServer(("127.0.0.1", 47615), functools.partial(Quiet, directory=root))
threading.Thread(target=server.serve_forever, daemon=True).start()
webview.create_window("Crate", "http://127.0.0.1:47615/index.html", width=1100, height=720)
webview.settings['ALLOW_DOWNLOADS'] = True
webview.start(private_mode=False)
