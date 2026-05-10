# DRMS – Disaster Relief Management System
## Frontend Prototype

**Course:** Technical & Business Writing  
**University:** International Islamic University Islamabad (IIUI)  
**Department:** BS Software Engineering

---

## Project Structure

```
drms-project/
├── index.html          ← Main HTML file (open this in browser)
├── css/
│   └── style.css       ← All styles (theme, layout, animations)
├── js/
│   └── main.js         ← Interactivity (live alerts, counters, pings)
├── assets/             ← Place any images or icons here
└── README.md           ← This file
```

## How to Open in VS Code

1. **Extract** the zip file
2. **Open VS Code**
3. Go to `File → Open Folder` and select the `drms-project` folder
4. Right-click `index.html` → **Open with Live Server**
   - Install the **Live Server** extension if not already installed

## How to View Without VS Code

Simply double-click `index.html` — it opens in your browser directly.
*(Note: fonts load from Google Fonts, so an internet connection is needed.)*

## Design Theme

| Element     | Value                |
|-------------|----------------------|
| Primary     | Deep Navy `#0B1E3D`  |
| Accent      | Emergency Orange `#D95D00` |
| Background  | Navy dark `#0B1E3D`  |
| Text        | White / muted        |
| Font        | Sora (headings + body) |
| Mono        | JetBrains Mono       |
| Icons       | Tabler Icons (CDN)   |

## Features in the Prototype

- Sticky navbar with live alert badge
- Hero section with animated stat counters
- Live dashboard panel with metric cards
- Animated GPS map with pulsing location dots
- Real-time alerts list and resource progress bars
- 8-feature grid with hover animations
- Interactive SOS mobile app mockup
- Clickable emergency type tags
- SOS button with simulated dispatch flow
- Fully responsive (mobile, tablet, desktop)

## Technologies Used

- HTML5, CSS3, Vanilla JavaScript
- Google Fonts (Sora, JetBrains Mono)
- Tabler Icons (via CDN)
- CSS animations & IntersectionObserver API
