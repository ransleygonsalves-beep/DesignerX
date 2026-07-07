# DesignerX

A Chrome extension for UAT (User Acceptance Testing). Drop numbered pins on any website, highlight areas, record video walkthroughs, and export a full PDF report for developers.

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
7. Optionally record the tab with **Start Recording** and paste the shareable video URL into the **Recording link** field
8. Click **Export PDF** to download a full report with screenshots, annotations, and severity tags

## Notes

- Reloading the extension from `chrome://extensions` will disconnect it from already-open tabs — reload the tab to reconnect
- Annotations are saved automatically to local browser storage per page URL
- The side panel requires Chrome 114 or later
