"""
Bela-AI V2 Event Handler Routing Layer
File: backend/app/events/event_handler.py
"""

from app.utils.logger import logger
from app.events.event_bus import EventBus
from app.queue.task_queue import TaskQueue

class EventHandler:
    def __init__(self, event_bus: EventBus, task_queue: TaskQueue):
        self.event_bus = event_bus
        self.task_queue = task_queue
        self.register_events()

    def register_events(self):
        """Binds system events to secure task router callbacks."""
        self.event_bus.subscribe("OPEN_APP", self._on_app_open)
        self.event_bus.subscribe("WRITE_FILE", self._on_write_file)
        self.event_bus.subscribe("DELETE_FILE", self._on_delete_file)
        self.event_bus.subscribe("STREAM_AUDIO", self._on_stream_audio)

    # Callbacks
    def _on_app_open(self, payload: dict):
        logger.info(f"Event Received [OPEN_APP]: Processing system request for '{payload.get('app_name')}'")
        self.task_queue.push({
            "step_id": "evt_" + str(payload.get("app_name")).lower().replace(" ", "_"),
            "action": "OPEN_APP",
            "params": payload,
            "category": "SAFE"
        })

    def _on_write_file(self, payload: dict):
        logger.info(f"Event Received [WRITE_FILE]: Queueing secure file payload.")
        self.task_queue.push({
            "step_id": "evt_file_" + str(payload.get("file_name")).replace(".", "_"),
            "action": "WRITE_FILE",
            "params": payload,
            "category": "SAFE"
        })

    def _on_delete_file(self, payload: dict):
        logger.info(f"Event Received [DELETE_FILE]: Queueing file deletion task.")
        self.task_queue.push({
            "step_id": "evt_del_" + str(payload.get("file_name")).replace(".", "_"),
            "action": "DELETE_FILE",
            "params": payload,
            "category": "DANGEROUS"
        })

    def _on_stream_audio(self, payload: dict):
        logger.info(f"Event Received [STREAM_AUDIO]: Activating audio stream queue.")
        self.task_queue.push({
            "step_id": "evt_stream_" + str(payload.get("track_id")),
            "action": "STREAM_AUDIO",
            "params": payload,
            "category": "SAFE"
        })
