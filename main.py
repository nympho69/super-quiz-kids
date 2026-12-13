import asyncio
import base64
import hashlib
import os
import re
import sys
import pathlib
import urllib.parse
import urllib.request
import webview

try:
    import edge_tts
except Exception:
    edge_tts = None

NEURAL_VOICES = {
    "ru": "ru-RU-SvetlanaNeural",
    "uk": "uk-UA-PolinaNeural",
    "en": "en-US-AnaNeural",
}


def get_base_dir() -> pathlib.Path:
    if getattr(sys, "frozen", False) and hasattr(sys, "_MEIPASS"):
        return pathlib.Path(sys._MEIPASS)
    return pathlib.Path(__file__).resolve().parent


def get_app_data_dir() -> pathlib.Path:
    appdata = os.environ.get("APPDATA")
    if appdata:
        save_dir = pathlib.Path(appdata) / "PavelArturQuiz"
    else:
        save_dir = pathlib.Path.home() / ".pavel_artur_quiz"
    save_dir.mkdir(parents=True, exist_ok=True)
    return save_dir


def split_tts_chunks(text: str, max_len: int = 170) -> list[str]:
    clean = re.sub(r"\s+", " ", (text or "").strip())
    if not clean:
        return []
    if len(clean) <= max_len:
        return [clean]

    chunks = []
    sentences = re.split(r"(?<=[.!?])\s+", clean)
    current = ""
    for sentence in sentences:
        if len(sentence) > max_len:
            if current:
                chunks.append(current)
                current = ""
            words = sentence.split(" ")
            part = ""
            for w in words:
                candidate = f"{part} {w}".strip()
                if len(candidate) <= max_len:
                    part = candidate
                else:
                    if part:
                        chunks.append(part)
                    part = w
            if part:
                chunks.append(part)
        else:
            candidate = f"{current} {sentence}".strip()
            if len(candidate) <= max_len:
                current = candidate
            else:
                if current:
                    chunks.append(current)
                current = sentence
    if current:
        chunks.append(current)
    return chunks


async def _synth_edge_tts(text: str, voice: str) -> bytes:
    comm = edge_tts.Communicate(text, voice)
    buf = bytearray()
    async for chunk in comm.stream():
        if chunk.get("type") == "audio":
            buf.extend(chunk["data"])
    return bytes(buf)


def synth_neural_mp3(text: str, lang_code: str) -> bytes:
    if edge_tts is None:
        return b""
    voice = NEURAL_VOICES.get(lang_code, NEURAL_VOICES["ru"])
    try:
        return asyncio.run(_synth_edge_tts(text, voice))
    except Exception:
        return b""


def synth_google_fallback_mp3(text: str, lang_code: str) -> bytes:
    chunks = split_tts_chunks(text)
    parts = []
    for chunk in chunks:
        q = urllib.parse.quote(chunk)
        url = f"https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl={lang_code}&q={q}"
        req = urllib.request.Request(
            url,
            headers={"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"},
        )
        with urllib.request.urlopen(req, timeout=8) as resp:
            parts.append(resp.read())
    return b"".join(parts)


class QuizApi:
    def __init__(self):
        app_dir = get_app_data_dir()
        self.save_path = app_dir / "save.json"
        self.tts_cache_dir = app_dir / "tts_cache_neural"
        self.tts_cache_dir.mkdir(parents=True, exist_ok=True)

    def load_state(self) -> str:
        try:
            if self.save_path.exists():
                return self.save_path.read_text(encoding="utf-8")
        except Exception:
            pass
        return ""

    def save_state(self, payload: str) -> bool:
        try:
            tmp_path = self.save_path.with_suffix(".tmp")
            tmp_path.write_text(payload, encoding="utf-8")
            tmp_path.replace(self.save_path)
            return True
        except Exception:
            return False

    def get_tts_audio(self, text: str, lang: str = "ru") -> str:
        lang_code = lang if lang in ("ru", "uk", "en") else "ru"
        clean = re.sub(r"\s+", " ", (text or "").strip())
        if not clean:
            return ""

        key = hashlib.sha1(f"neural_v1:{lang_code}:{clean}".encode("utf-8")).hexdigest()
        cache_file = self.tts_cache_dir / f"{key}.mp3"

        try:
            if cache_file.exists() and cache_file.stat().st_size > 200:
                mp3_bytes = cache_file.read_bytes()
            else:
                mp3_bytes = synth_neural_mp3(clean, lang_code)
                if len(mp3_bytes) < 200:
                    mp3_bytes = synth_google_fallback_mp3(clean, lang_code)
                if len(mp3_bytes) > 200:
                    cache_file.write_bytes(mp3_bytes)

            if not mp3_bytes:
                return ""
            return "data:audio/mpeg;base64," + base64.b64encode(mp3_bytes).decode("ascii")
        except Exception:
            return ""


def main():
    base_dir = get_base_dir()
    index_html = base_dir / "web" / "index.html"
    api = QuizApi()

    webview.create_window(
        title="Супер Квиз — Павел и Артур",
        url=str(index_html),
        js_api=api,
        width=1180,
        height=820,
        min_size=(840, 640),
        background_color="#FFF8EC",
    )
    webview.start(http_server=True)


if __name__ == "__main__":
    main()
