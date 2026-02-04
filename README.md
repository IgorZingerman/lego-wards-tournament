# Lego Wars Tournament

A simple HTML/JavaScript application for managing Lego Robotics tournaments, featuring team management, timers, and round-robin match tracking.

## Features

- Multiple timer support (3:00, 0:45, 0:15) with visual feedback
- Round-robin tournament management
- Next game display with score tracking
- Real-time rankings
- Sound notifications
- Web-safe color palette optimized for projectors
- HD TV optimized layout

## Project Structure

```
classic/
├── src/
│   ├── index.html          # Main tournament application
│   ├── teams.json          # Team configuration file
│   ├── server.js           # Node.js Express server
│   ├── beep.mp3           # Timer warning sound
│   ├── powerdown.mp3      # Timer end sound
│   ├── roundrobin.js      # Round-robin match generator utility
│   ├── teams.pages        # Pages document (backup/reference)
│   └── *.html             # Additional HTML files
├── package.json           # Node.js dependencies
├── .npmrc                 # npm registry configuration
├── .gitignore             # Git ignore rules
└── README.md              # This file
```

## Getting Started

### Using Node.js Server (Recommended)

1. Install dependencies:
```bash
npm install
```

2. Start the server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

The server will automatically serve all files from the `src` directory.

### Alternative: Direct File Access

You can also open `src/index.html` directly in a web browser, but note that:
- The `teams.json` file may not load due to CORS restrictions
- For best results, use the Node.js server or another local web server

### Other Local Server Options

```bash
# Using Python 3
cd src
python3 -m http.server 8000

# Using Node.js (http-server)
npx http-server src -p 8000
```

## Configuration

### Teams

Edit `src/teams.json` to configure teams:

```json
[
  "Team Name - 1",
  "Team Name - 2",
  "Team Name - 3"
]
```

## Usage

1. **Timer Controls**: Use the main timer (3:00) or toggle additional timers (45s, 15s)
2. **Next Game**: View and score the current match using the +/- buttons
3. **Complete Game**: Click "Complete Game" to finalize scores and move to the next match
4. **Rankings**: View real-time rankings on the left sidebar
5. **Advanced**: Click "Advanced" button to access manual team score adjustments

## Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript
- Node.js / Express (server)
- Web-safe color palette (256 colors)
