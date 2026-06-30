"""
Input Stream - Multi-Channel Input Processing (Bela-AI V8)
File: backend/app/v8/perception/input_stream.py
"""

import time

class InputStream:
    """
    Ingests text, voice, file changes, and background signals into the global perception matrix.
    """

    def __init__(self):
        self.raw_queue = []
        self.processed_history = []

    def ingest(self, channel, payload):
        """
        Receives external trigger data (e.g. from terminal, user voice, API webhooks, file-watcher).
        """
        input_event = {
            "id": f"inp_{int(time.time() * 1000)}",
            "channel": channel, # e.g. "chat", "voice", "system_fs", "webhook"
            "payload": payload,
            "received_at": time.time(),
            "status": "raw"
        }
        self.raw_queue.append(input_event)
        return input_event

    def fetch_pending(self):
        """
        Retrieves all pending inputs and marks them as processed.
        """
        pending = list(self.raw_queue)
        self.raw_queue.clear()
        
        for item in pending:
            item["status"] = "processed"
            self.processed_history.append(item)
            
        if len(self.processed_history) > 500:
            self.processed_history = self.processed_history[-500:]
            
        return pending
