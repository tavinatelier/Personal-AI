"""
Bela-AI Local Speech to Text (STT) Service
File: voice/speech_to_text.py
"""

import speech_recognition as sr
from app.utils.logger import logger

class SpeechToTextService:
    def __init__(self):
        logger.info("Initializing SpeechToText service...")
        self.recognizer = sr.Recognizer()
        self.recognizer.energy_threshold = 300  # Adjust for background noise
        self.recognizer.dynamic_energy_threshold = True
        logger.info("Speech recognition engines calibrated.")

    def listen_and_transcribe(self, timeout: int = 5) -> str | None:
        """Listens from the default hardware microphone and transcribes using Google Speech Recognition."""
        with sr.Microphone() as source:
            logger.info("🎤 Listening to Senpai... Speak now!")
            # Adjust for ambient sound
            self.recognizer.adjust_for_ambient_noise(source, duration=1)
            
            try:
                audio = self.recognizer.listen(source, timeout=timeout, phrase_time_limit=10)
                logger.info("Thinking... Parsing vocal waveforms...")
                text = self.recognizer.recognize_google(audio)
                logger.info(f"Vocal transcription successful: '{text}'")
                return text
            except sr.WaitTimeoutError:
                logger.warning("Vocal input timeout. Senpai didn't say anything.")
                return None
            except sr.UnknownValueError:
                logger.warning("Could not understand the audio waveform.")
                return None
            except sr.RequestError as e:
                logger.error(f"Could not request speech recognition results: {e}")
                return None

if __name__ == "__main__":
    # Test execution
    stt = SpeechToTextService()
    text = stt.listen_and_transcribe()
    print(f"Result: {text}")
