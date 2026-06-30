"""
Event Listener - Subsystem Signals and Event Dispatcher (Bela-AI V8)
File: backend/app/v8/perception/event_listener.py
"""

class EventListener:
    """
    Subscribes and dispatches system-wide signals allowing decoupled communication between sensors, planners, and executors.
    """

    def __init__(self):
        self.listeners = {}
        self.dispatched_events = []

    def subscribe(self, event_type, callback):
        """
        Registers a callback hook to listen for a specific event type.
        """
        if event_type not in self.listeners:
            self.listeners[event_type] = []
        self.listeners[event_type].append(callback)

    def dispatch(self, event_type, payload):
        """
        Broadcasts an event to all active sub-listeners and appends to telemetry archives.
        """
        event_packet = {
            "event_type": event_type,
            "payload": payload,
            "dispatched_at": __import__("time").time()
        }
        
        self.dispatched_events.append(event_packet)
        if len(self.dispatched_events) > 200:
            self.dispatched_events.pop(0)

        # Call callbacks
        if event_type in self.listeners:
            for callback in self.listeners[event_type]:
                try:
                    callback(payload)
                except Exception as e:
                    print(f"⚠️ Event callback failed for {event_type}: {e}")

        return event_packet

    def get_events_by_type(self, event_type):
        return [e for e in self.dispatched_events if e["event_type"] == event_type]
