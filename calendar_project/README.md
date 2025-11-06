Simple Calendar Project
-----------------------

Files:
- index.html : Main page
- styles.css : Styling
- app.js     : Logic (vanilla JS)
- events.json: Static events data (edit as needed)

How to run:
1. Open index.html in a browser (no server required for most browsers).
2. To use fetch locally in Chrome, serve the folder with a simple HTTP server:
   python -m http.server 8000
   then open http://localhost:8000

Notes:
- Current date is highlighted.
- Use < and > buttons to navigate months.
- Events are loaded from events.json and displayed on their dates.
- Overlapping events show as multiple colored items.
