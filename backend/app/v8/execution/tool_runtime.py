"""
Tool Runtime - Core System Tool Registries (Bela-AI V8)
File: backend/app/v8/execution/tool_runtime.py
"""

class ToolRuntime:
    """
    Houses actual implementation of safe system tools.
    """

    def write_scratchfile(self, filename, content):
        """
        Creates or updates small text files in safe directory.
        """
        import os
        safe_dir = "backend/app/state"
        if not os.path.exists(safe_dir):
            os.makedirs(safe_dir)
            
        clean_name = os.path.basename(filename)
        path = os.path.join(safe_dir, clean_name)
        
        with open(path, "w", encoding="utf-8") as f:
            f.write(content)
            
        return f"Successfully wrote {len(content)} characters to safe scratchfile '{clean_name}'"

    def delete_scratchfile(self, filename):
        """
        Deletes small files from the safe directory.
        """
        import os
        safe_dir = "backend/app/state"
        clean_name = os.path.basename(filename)
        path = os.path.join(safe_dir, clean_name)
        
        if os.path.exists(path):
            os.remove(path)
            return f"Successfully deleted scratchfile '{clean_name}'"
        return f"File '{clean_name}' not found inside safe scratch directory."

    def web_search(self, query):
        """
        Simulates web search grounding query.
        """
        return f"Search result for '{query}': Identified 3 relevant document nodes pointing to Bela system docs."

    def voice_synth(self, text):
        """
        Simulates anime-styled voice synthesis telemetry logs.
        """
        return f"[Vocal Synthesizer Zephyr] Spoken: '{text}'"
