import os
import sys
import pathlib
import webview


def get_base_dir() -> pathlib.Path:
    if getattr(sys, "frozen", False) and hasattr(sys, "_MEIPASS"):
        return pathlib.Path(sys._MEIPASS)
    return pathlib.Path(__file__).resolve().parent


def get_save_path() -> pathlib.Path:
    appdata = os.environ.get("APPDATA")
    if appdata:
        save_dir = pathlib.Path(appdata) / "PavelArturQuiz"
    else:
        save_dir = pathlib.Path.home() / ".pavel_artur_quiz"
    save_dir.mkdir(parents=True, exist_ok=True)
    return save_dir / "save.json"


class QuizApi:
    def __init__(self):
        self.save_path = get_save_path()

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
