# 🎵 Resonance - Web Music Player

A sleek, responsive, and glassmorphic web music player built with **HTML5**, **CSS3**, and **Vanilla JavaScript**. Features dynamic track loading via JSON, HTML5 Audio API integration, custom audio controls, volume management, repeat/shuffle modes, and an interactive playlist view.

---

## ✨ Features

- 🎧 **Full Audio Controls**: Play, pause, skip forward, skip backward, and drag-to-seek progress bar with real-time time code updates.
- 🔀 **Shuffle & Repeat**: Enable random track selection or loop the currently playing song effortlessly.
- 🔊 **Volume Management**: Precise volume range slider with automatic dynamic icon updates and instant click-to-mute.
- 📜 **Dynamic Playlist**: Playlist populated dynamically from `musicData.json` with visual indicators for currently playing tracks.
- 🎨 **Modern Glassmorphic UI**: High-end dark theme design using backdrop filters, custom slider elements, smooth transitions, and custom scrollbars.
- 📱 **Responsive Design**: Mobile-first design featuring an off-canvas drawer playlist for mobile devices and a full sidebar view for desktop viewports.

---

## 🛠️ Tech Stack

- **Markup**: [HTML5](https://developer.mozilla.org/en-US/docs/Web/HTML) with semantic structure and custom data attributes.
- **Styling**: [Vanilla CSS3](https://developer.mozilla.org/en-US/docs/Web/CSS) utilizing CSS custom properties (variables), Flexbox, CSS Grid, media queries, and glassmorphism.
- **Typography & Icons**: [Google Fonts (Inter)](https://fonts.google.com/specimen/Inter) & [Material Symbols Rounded](https://fonts.google.com/icons).
- **Scripting**: [JavaScript (ES6 Modules)](https://developer.mozilla.org/en-US/docs/Web/JavaScript) utilizing the HTML5 `Audio` API and `fetch` API.

---

## 📂 Project Structure

```text
Web Music Player/
├── Songs/                      # Audio files directory (.mp3)
│   ├── At Peace.mp3
│   ├── NF_-_The_Search_CeeNaija.com_.mp3
│   ├── PABLO -KING.mp3
│   ├── Paul_C._Schmidt_-_Interstellar_Main_Theme_(mp3.pm).mp3
│   └── Winning Speech.mp3
├── Music.html                  # Main HTML markup
├── Music.css                   # Stylesheet & CSS Design Tokens
├── Music.js                    # ES Module handling player logic
├── musicData.json              # Playlist metadata database
├── favicon.svg                 # Application favicon icon
├── backgroundImage.png         # Modern aesthetic background asset
├── *.jpg / *.avif              # Album poster artwork assets
└── README.md                   # Project documentation
```

---

## 🚀 Getting Started

Because the application uses `fetch()` to load `musicData.json`, it must be served over an HTTP/HTTPS server (rather than opened via `file://`).

### Option 1: VS Code Live Server Extension
1. Open the project folder in VS Code.
2. Install the **Live Server** extension.
3. Right-click [`Music.html`](file:///c:/Users/karti/WORK/Projects/Web%20Music%20Player/Music.html) and select **Open with Live Server**.

### Option 2: Python Simple HTTP Server
Open your terminal in the project directory and run:
```bash
python -m http.server 8000
```
Then visit `http://localhost:8000/Music.html` in your web browser.

### Option 3: Node.js `npx serve`
```bash
npx serve .
```

---

## ➕ Adding Your Own Music

To add new songs to the player:

1. Place your audio file (`.mp3`) into the [`Songs/`](file:///c:/Users/karti/WORK/Projects/Web%20Music%20Player/Songs) folder.
2. Place your album cover image into the project root directory.
3. Open [`musicData.json`](file:///c:/Users/karti/WORK/Projects/Web%20Music%20Player/musicData.json) and append a new JSON object entry:

```json
{
  "backgroundImage": "your-cover.jpg",
  "posterUrl": "your-cover.jpg",
  "title": "Song Title",
  "album": "Album Name",
  "year": 2025,
  "artist": "Artist Name",
  "musicPath": "./Songs/YourSong.mp3"
}
```

---

## 📄 License

This project is open-source and available for learning and personal customization.
