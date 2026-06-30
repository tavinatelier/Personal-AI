"""
Cognition Runner - Entry Point for Independent Cognitive Execution (Bela-AI V7)
File: backend/app/run_cognition.py
"""

import sys
import os

# Adjust path so we can run directly from backend folder or app folder
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

try:
    from app.consciousness.cognition_loop import CognitionLoop
except ImportError:
    from consciousness.cognition_loop import CognitionLoop

if __name__ == "__main__":
    brain = CognitionLoop()
    brain.start(interval_seconds=3)
