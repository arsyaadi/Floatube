# Floatube

A lightweight, developer-focused Chrome Extension to force-enable Picture-in-Picture (PiP) mode on YouTube.

## Features
- **Zero External Dependencies**: Pure Vanilla JS.
- **Manifest V3**: Future-proof and secure.
- **Minimal Permissions**: Uses only `activeTab` and `scripting` to respect privacy.
- **Smart Toggling**: Detects if PiP is active and toggles it off, or enables it if inactive.

## Installation (Developer Mode)

1. **Clone or Download** this project to a folder (e.g., `Floatube`).
2. Open Google Chrome and navigate to `chrome://extensions`.
3. Toggle **Developer mode** in the top-right corner.
4. Click **Load unpacked** in the top-left.
5. Select the `Floatube` folder.
6. Pin the Floatube icon to your toolbar for easy access.

## Usage

1. Open a YouTube video.
2. Click the Floatube extension icon.
3. The video active video element will pop out into a floating window.

## Technical Details

### Architecture
- **Manifest V3**: Replaces the old `background_page` with a transient `service_worker`.
- **Injection**: Uses `chrome.scripting.executeScript` triggered by `chrome.action.onClicked`. This avoids permanently running content scripts on every YouTube page, reducing memory footprint to near zero when not in use.

### Limitations
- **User Gesture**: The `requestPictureInPicture()` API strictly requires a user gesture (interaction). While clicking the extension action acts as a gesture, passing this context to the page content script is handled by Chrome. In some cases (rare), if the video element has "never" been interacted with, the browser might block it. Floatube handles this by alerting the user to interact with the page once.
- **DOM Dependencies**: Relies on `document.querySelector('video')`. While robust for YouTube (which uses standard HTML5 video), drastic changes to YouTube's player DOM could theoretically affect detection.

## Files
- `manifest.json`: Configuration and permissions.
- `background.js`: Event listener for the extension icon.
- `content.js`: Logic to find the video and toggle PiP.
