"""Query channels in a fresh Codex process using its active configuration."""
import json
import subprocess
import threading
from urllib.parse import urlsplit

from check_connection import SITES


class LoginRequired(Exception):
    pass


def check_error(error):
    message = str(error).lower()
    if any(word in message for word in ("invalid_scope", "invalid_grant", "auth required",
           "authentication required", "authorization required", "unauthorized", "401")):
        raise LoginRequired
    raise RuntimeError("Channel query failed. Verify MCP availability and network access.")


def channels(edition):
    server, url = SITES[edition]
    proc = subprocess.Popen(["codex", "app-server", "--listen", "stdio://"],
                            stdin=subprocess.PIPE, stdout=subprocess.PIPE,
                            stderr=subprocess.DEVNULL, text=True, encoding="utf-8")
    timeout = threading.Timer(90, proc.kill)
    timeout.start()

    def send(message):
        proc.stdin.write(json.dumps(message) + "\n")
        proc.stdin.flush()

    def request(number, method, params):
        send({"id": number, "method": method, "params": params})
        for line in proc.stdout:
            reply = json.loads(line)
            if reply.get("id") == number and "method" not in reply:
                if "error" in reply:
                    check_error(reply["error"])
                return reply["result"]
        raise RuntimeError("Codex closed the MCP session or timed out.")

    try:
        request(1, "initialize", {"clientInfo": {"name": "aitoearn-setup", "version": "1"},
                                  "capabilities": {"experimentalApi": True}})
        send({"method": "initialized"})
        tid = request(2, "thread/start", {"ephemeral": True})["thread"]["id"]
        status = request(3, "mcpServerStatus/list", {"threadId": tid, "serverName": server})
        row = next((r for r in status["data"] if r["name"] == server), None)
        if not row or row.get("httpOrigin") != "https://" + urlsplit(url).netloc:
            raise RuntimeError("Codex could not verify the selected server origin.")
        if row.get("runtimeStatus") == "authenticationRequired" or row.get("authStatus") == "notLoggedIn":
            raise LoginRequired
        if set(row.get("tools", {})) == {"aitoearn_connection_help"}:
            raise LoginRequired
        if row.get("authStatus") != "oAuth":
            raise RuntimeError("Codex could not confirm OAuth for the selected connection.")
        result = request(4, "mcpServer/tool/call", {"threadId": tid, "server": server,
                         "tool": "list_channel_platforms", "arguments": {}})
        if result.get("isError"):
            check_error(result.get("content"))
        candidates = [result.get("structuredContent")]
        for item in result.get("content", []):
            if item.get("type") == "text":
                try:
                    candidates.append(json.loads(item["text"]))
                except ValueError:
                    continue
        for obj in candidates:
            if isinstance(obj, dict) and isinstance(obj.get("list"), list):
                return [item["platform"] for item in obj["list"]]
        raise RuntimeError("Channel query returned an unrecognized response.")
    finally:
        timeout.cancel()
        proc.terminate()
        try:
            proc.wait(timeout=3)
        except subprocess.TimeoutExpired:
            proc.kill()
            proc.wait()
