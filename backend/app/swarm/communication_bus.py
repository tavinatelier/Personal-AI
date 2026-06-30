"""
Communication Bus - Agent Network Layer (Bela-AI V7)
File: backend/app/swarm/communication_bus.py
"""

class CommunicationBus:
    """
    Shared messaging layer between swarm agents.
    """

    def __init__(self):
        self.messages = []

    def broadcast(self, message):
        self.messages.append(message)

    def read_all(self):
        return self.messages
