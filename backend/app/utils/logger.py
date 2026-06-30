"""
Bela-AI Logger Utility
File: backend/app/utils/logger.py
"""

import logging
import sys

# Formatter with nice ASCII decorations for the console
class BelaConsoleFormatter(logging.Formatter):
    COLOR_RESET = "\033[0m"
    COLOR_PINK = "\033[38;5;206m"
    COLOR_CYAN = "\033[36m"
    COLOR_GREEN = "\033[32m"
    COLOR_YELLOW = "\033[33m"
    COLOR_RED = "\033[31m"

    def format(self, record):
        # Prefix depending on logging level or specialty
        emoji = "🌸 [Bela]"
        if record.levelno == logging.WARNING:
            emoji = "⚠️ [Bela-Warning]"
            color = self.COLOR_YELLOW
        elif record.levelno >= logging.ERROR:
            emoji = "💥 [Bela-Error]"
            color = self.COLOR_RED
        elif "planner" in record.name or "brain" in record.name:
            emoji = "🧠 [Bela-Brain]"
            color = self.COLOR_CYAN
        elif "speech" in record.name or "voice" in record.name:
            emoji = "🔊 [Bela-Voice]"
            color = self.COLOR_PINK
        elif "tool" in record.name or "automation" in record.name:
            emoji = "🛠️ [Bela-Action]"
            color = self.COLOR_GREEN
        else:
            color = self.COLOR_PINK

        msg = super().format(record)
        return f"{color}{emoji} {msg}{self.COLOR_RESET}"

# Create Logger
logger = logging.getLogger("bela")
logger.setLevel(logging.DEBUG)

# Terminal stream handler
stream_handler = logging.StreamHandler(sys.stdout)
stream_handler.setLevel(logging.INFO)
formatter = BelaConsoleFormatter('%(asctime)s - %(message)s', datefmt='%H:%M:%S')
stream_handler.setFormatter(formatter)

logger.addHandler(stream_handler)
