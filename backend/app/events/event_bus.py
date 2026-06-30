"""
Bela-AI V2 Event Bus Core
File: backend/app/events/event_bus.py
"""

from app.utils.logger import logger

class Event:
    def __init__(self, name: str, payload: dict):
        self.name = name
        self.payload = payload

class EventBus:
    def __init__(self):
        self.listeners = {}
        logger.info("Bela-AI V2 Scalable Event Bus online.")

    def subscribe(self, event_name: str, callback_fn):
        """Registers a listener callback for a specific event name."""
        if event_name not in self.listeners:
            self.listeners[event_name] = []
        self.listeners[event_name].append(callback_fn)
        logger.info(f"Subscribed callback handler to event channel: '{event_name}'")

    def publish(self, event_name: str, payload: dict):
        """Publishes an event to all subscribed callback channels."""
        logger.info(f"Publishing event '{event_name}' with payload data: {payload}")
        if event_name in self.listeners:
            for callback in self.listeners[event_name]:
                try:
                    callback(payload)
                except Exception as e:
                    logger.error(f"Error handling event '{event_name}' in listener: {e}")
        else:
            logger.warning(f"No active listeners subscribed to event channel: '{event_name}'")
