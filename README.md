# 🇨 Text Reader – Natural TTS Extension v1.3.5

A professional, corporate-themed text-to-speech extension with natural-sounding voices, real-time multi-word red highlighting, and a fully movable and resizable floating toolbar.

**v1.3.5 Update**: NEW Virtual Overlay highlighting! The extension now draws red highlights directly on top of the page using a fixed-position overlay system. This method works on all websites, even those with complex React/Vue/Slate editors that block DOM modifications.

---

## Features

- **Professional Branding** – Rebranded as "Text Reader" with a clean corporate blue theme.
- **Multi-Word Highlighting** – Highlights 3-4 words at a time in **Red** as it reads, moving along with the speech for better focus.
- **Multiple Natural Voices** – Choose between natural-sounding **British**, **American**, and **Australian** female voices.
- **Movable & Resizable Toolbar** – Drag the toolbar anywhere on the page, and resize it by dragging the right edge to see the text preview better.
- **Play / Pause / Resume** – Full playback control from both the popup and the floating toolbar.
- **Rewind & Skip** – Jump back or forward 10 seconds at a time.
- **Progress Bar** – Click anywhere on the progress bar to seek to that position.
- **Text Selection** – Select any text on the page and a tooltip appears to read just that selection with multi-word highlighting.
- **Speed Control** – Choose from 0.75×, 1×, 1.25×, 1.5×, 1.75×, or 2× reading speed.
- **Keyboard Shortcut** – Press `Alt+R` on any page to toggle play/pause.
- **Works in Chrome & Opera** – Built with Manifest V3, compatible with both browsers.

---

## Installation

### Chrome
1. Open Chrome and go to `chrome://extensions/`
2. Enable **Developer mode** (toggle in the top-right corner)
3. Click **Load unpacked**
4. Select the `tts-extension` folder
5. The 📖 Text Reader icon will appear in your toolbar

### Opera
1. Open Opera and go to `opera://extensions/`
2. Enable **Developer mode**
3. Click **Load unpacked**
4. Select the `tts-extension` folder
5. The extension will be active immediately

---

## How to Use

### Reading the whole page
1. Click the **Text Reader** icon in your browser toolbar.
2. Click the **Play button** (blue circle) — the floating toolbar appears and reading begins.
3. 3-4 words are highlighted in red as they are spoken.

### Reading selected text
1. **Select any text** on the page with your mouse.
2. A small tooltip appears — click **"Read aloud"**.
3. Only the selected text is read, with multi-word red highlighting.

### Floating Toolbar Controls

| Button | Action |
|--------|--------|
| 📖 | Drag to move the toolbar |
| ⏪ −10s | Rewind 10 seconds |
| ▶/⏸ | Play or Pause |
| ⏩ +10s | Skip forward 10 seconds |
| Progress bar | Click to seek to any position |
| Speed (e.g. 1×) | Cycle through reading speeds |
| 🇬🇧/🇺🇸/🇦🇺 | Toggle between British, American, and Australian voices |
| ✕ | Close the toolbar and stop reading |

### Keyboard Shortcut
- **`Alt + R`** — Toggle play/pause on any page

---

## Voice Quality Notes

The extension uses the best available voices in your browser:
- **British**: "Google UK English Female"
- **American**: "Google US English"
- **Australian**: "Microsoft Natasha Online (Natural)"

For the best experience, use **Google Chrome** with an internet connection.

---

## Privacy

This extension operates entirely within your browser using the Web Speech API. No text is sent to any external server.
