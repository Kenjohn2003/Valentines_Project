# Valentine's Day Project 💕

A playful Valentine's invitation web app that "forces" your girlfriend to accept — the **No** button runs away when she tries to click it!

## How It Works

1. **index.html** – The invitation page with "Will You Be My Valentine?"
2. **Runaway No button** – The No button moves away when the cursor gets close (desktop) or when tapped (mobile), making it nearly impossible to reject
3. **Yes button** – Clicking Yes redirects to the success page
4. **success.html** – Shows a couple picture and sweet message

## Setup

1. Open `index.html` in a browser, or run a local server:
   ```bash
   npx serve .
   ```
2. Share the URL or open it on your phone to surprise her!

## Add Your Photos (Slideshow)

1. Add your photos to the `images/` folder
2. Edit the `imagePaths` array in `success.html` to list your filenames, e.g.:
   ```js
   const imagePaths = ['images/photo1.jpg', 'images/photo2.jpg', 'images/couple.png'];
   ```
3. Photos cycle every 4 seconds. If no images load, a placeholder is shown

## Customize

- **success.html** – Edit the sweet message text to personalize it
- **styles.css** – Change colors, fonts, or layout
- **index.html** – Modify the invitation message

Happy Valentine's Day! 🌹
