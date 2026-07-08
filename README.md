# DesignerX

A Chrome extension for UAT (User Acceptance Testing). Drop numbered pins on any website, highlight areas, record screen walkthroughs with optional mic audio, attach multiple video recording links, and export a full PDF report for developers.

## Installing on Chrome

### Option 1: Install from the `dist` folder (pre-built)

1. Open Chrome and go to `chrome://extensions`
2. Enable **Developer mode** using the toggle in the top-right corner
3. Click **Load unpacked**
4. Select the `dist` folder inside this project directory
5. The DesignerX icon will appear in your Chrome toolbar

### Option 2: Build from source, then install

**Prerequisites:** Node.js 18+

```bash
npm install
npm run build
```

Then follow the steps in Option 1, pointing Chrome at the `dist` folder.

---

## Using the Extension

1. Navigate to any website you want to annotate
2. Click the **DesignerX icon** in the toolbar — a side panel opens on the right
3. Click **Start Annotating** in the side panel
4. **Drop a pin** — click anywhere on the page to place a numbered marker, fill in the comment form that appears
5. **Highlight an area** — click and drag to draw a rectangle over any region, then add a comment
6. Use the side panel to review all annotations, scroll to any pin, or delete individual items
7. **Record a walkthrough** — click **Record Tab** to capture your screen. Toggle **Mic** first to include your voice. The recording downloads automatically as a `.webm` file when you stop
8. **Attach recordings** — upload your `.webm` to Google Drive or Dropbox, then click **+ Add Recording** in the side panel. Paste the shareable link, optionally add a comment, and click **Add**. Repeat for as many recordings as needed
9. Click **Export PDF** to download a full report with screenshots, annotations, severity tags, and all recording links
10. Click **Copy Share Link** to generate a URL that lets developers view your annotations and recordings live on the real page — no extension required on their end

## Notes

- Reloading the extension from `chrome://extensions` will disconnect it from already-open tabs — reload the tab to reconnect
- Annotations and recordings are saved automatically to local browser storage per page URL
- The side panel requires Chrome 114 or later
- Mic permission is requested via a small popup window — Chrome cannot prompt for mic access directly from the side panel
