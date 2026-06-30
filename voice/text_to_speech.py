"""
Bela-AI Local Text to Speech (TTS) Service
File: voice/text_to_speech.py
"""

import os
from gtts import gTTS
from app.utils.logger import logger
from app.config import settings

class TextToSpeechService:
    def __init__(self):
        logger.info("Initializing TextToSpeech Service (gTTS/WebFallback Engine)...")
        self.lang = "en"
        self.tld = "co.uk"  # Gives a sweet, crisp crisp cadence

    def speak(self, text: str, output_path: str = "temp_speech.mp3", play_audio: bool = True):
        """Generates speech MP3 from text and plays it locally using system audio players."""
        logger.info(f"Speaking: '{text}'")
        try:
            # Clean text a bit to make pronunciation natural
            clean_text = text.replace("uwu", "oo-woo").replace("UWU", "oo-woo").replace("(•◡•)/", "")
            
            # Generate TTS
            tts = gTTS(text=clean_text, lang=self.lang, tld=self.tld, slow=False)
            
            # Save file
            tts.save(output_path)
            logger.info(f"Vocal waveform synthesized and saved to: {output_path}")

            if play_audio:
                # Play audio using platform-specific commands
                self._play_file(output_path)
        except Exception as e:
            logger.error(f"TTS synthesis failed: {e}", exc_info=True)

    def _play_file(self, path: str):
        """Cross-platform command-line audio playback."""
        logger.info(f"Playing vocal file: {path}")
        import platform
        system = platform.system().lower()
        
        try:
            if "windows" in system:
                os.system(f"start {path}")
            elif "darwin" in system:  # MacOS
                os.system(f"afplay {path}")
            else:  # Linux
                # mpg123 or play are common command line audio players
                os.system(f"mpg123 {path} > /dev/null 2>&1 || play {path} > /dev/null 2>&1")
        except Exception as e:
            logger.warning(f"Audio playback command failed: {e}. (Is an audio player installed?)")

if __name__ == "__main__":
    # Test execution
    tts = TextToSpeechService()
    tts.speak("Hello Senpai! Bela is fully operational on your computer!")
