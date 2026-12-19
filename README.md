# Super Quiz — Kids Learning Game

<p align="center">
  <img src="web/assets/images/avatars/pavel.png" width="96" alt="Super Quiz mascot" />
</p>

<p align="center">
  A colorful, voice-narrated educational quiz & memory game built for young kids — running natively on <strong>Web</strong>, <strong>Windows (.exe)</strong>, and <strong>Android (.apk)</strong> from a single codebase.
</p>

<p align="center">
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-Vanilla%20ES%20Modules-F7DF1E?logo=javascript&logoColor=black" />
  <img alt="Python" src="https://img.shields.io/badge/Windows-pywebview%20%2B%20PyInstaller-3776AB?logo=python&logoColor=white" />
  <img alt="Android" src="https://img.shields.io/badge/Android-WebView%20%2B%20TTS-3DDC84?logo=android&logoColor=white" />
  <img alt="CI" src="https://github.com/nympho69/secretquiz/actions/workflows/build-apk.yml/badge.svg" />
  <img alt="License" src="https://img.shields.io/badge/License-MIT-blue.svg" />
</p>

---

## Screenshots

| Welcome & Profiles | 13 Learning Modes |
| :---: | :---: |
| ![Welcome screen](docs/screenshots/welcome.png) | ![Main menu](docs/screenshots/menu.png) |

| Dinosaur Arithmetic | World Flags |
| :---: | :---: |
| ![Arithmetic quiz](docs/screenshots/arithmetic.png) | ![Flags quiz](docs/screenshots/flags.png) |

---

## Features

- **Kid-friendly, no-fail gameplay**: large tactile cards, no timers, gentle shake feedback on mistakes, confetti celebrations, and short fun facts after every correct answer.
- **Two independent player profiles** (`Pavel` & `Artur`) with separate stars, streaks, and collectible sticker albums persisted across launches.
- **13 game modes & categories**:
  - 🦖 **Dinosaurs** — 10 custom 3D-cartoon dinosaurs
  - 🦁 **Animals** — 12 custom 3D-cartoon animals
  - 🚩 **Flags** — 52 crisp inline SVG flags across 6 modes: *Easy, Medium, Hard, Expert (Nepal, Bhutan, Seychelles, ...), Twin Flags (lookalikes)*, and *All Flags* (names stay hidden until solved)
  - 🌍 **Countries** — clean flag-only identification
  - 🏰 **Capitals** — 28 capitals with *Easy / Hard / All* difficulty selection
  - 🍕 **Food** — 12 food riddles
  - 🪐 **Space** — 12 planets, stars, rockets, and stations
  - 🚒 **Vehicles** — 12 trucks, trains, planes, and cranes
  - 🦈 **Ocean** — 12 sea creatures
  - 🧮 **Arithmetic** — counting, addition, and subtraction visualized with dinosaurs
  - 🔷 **Geometry** — 12 colorful SVG shapes (labels hidden until solved)
  - 🃏 **Memory** — 4 match-the-pair decks (Dinosaurs, Animals, Flags, Space)
  - 🌈 **Super Mix** — random questions across all themes
- **Collectible Egg Hatching Reward**: finishing a round lets kids tap a dinosaur egg 3 times to crack it open and unlock one of 22 stickers.
- **3 languages (`RU` / `UA` / `EN`)** switchable live on any screen — UI, questions, facts, praise, and voice narration all adapt instantly.
- **Natural voice narration + synthesized SFX**:
  - **Windows `.exe`**: Microsoft Neural TTS (`edge-tts`: `SvetlanaNeural`, `PolinaNeural`, `AnaNeural`) with on-disk MP3 caching and fallback.
  - **Android `.apk`**: Native Android `TextToSpeech` bridge with cached online TTS fallback.
  - **Web**: Browser Web Speech API + Web Audio API synthesized sound effects (zero external audio files).

---

## Project Structure

```text
.
├── web/                        # Zero-dependency frontend (HTML / CSS / ES Modules)
│   ├── index.html
│   ├── css/style.css
│   ├── js/
│   │   ├── app.js              # Screens, confetti engine, event wiring
│   │   ├── game.js             # Round generator, Twin Flags & Memory decks
│   │   ├── audio.js            # Multi-platform TTS + Web Audio SFX synthesizer
│   │   ├── i18n.js             # RU / UK / EN dictionary
│   │   ├── storage.js          # pywebview API / localStorage persistence
│   │   └── data/               # Flags, countries, capitals, dinos, animals, math, etc.
│   └── assets/images/          # Custom cartoon illustrations & app icon
├── main.py                     # Windows desktop wrapper (pywebview + Neural TTS + save API)
├── build_exe.bat               # One-click PyInstaller build script
├── android/                    # Lightweight Android WebView wrapper + TTS bridge
└── .github/workflows/
    └── build-apk.yml           # Automated GitHub Actions APK build
```

---

## Running & Building

### Web (no build step)
```bash
python -m http.server 8000 --directory web
# Open http://localhost:8000
```

### Windows `.exe`
```powershell
python -m venv .venv
.\.venv\Scripts\pip install pywebview pyinstaller pillow edge-tts
.\build_exe.bat
# Output: dist\SuperQuiz.exe
```

### Android `.apk` (automated via GitHub Actions)
Push to `main` (or run the **Build Android APK** workflow manually in the **Actions** tab) and download `SuperQuiz-APK` from the workflow artifacts.

---

## License

Released under the [MIT License](LICENSE).
