# Shivani & Adesh — Engagement Invitation Website

A responsive bilingual engagement invitation website with Marathi as the default language.

## Open the website

Open `index.html` in a modern browser. For local server preview, run this from this folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Current event details

- Couple: Dr. MD. Gynac. Shivani Kale & Dr. MD. Peds. Adesh Raut
- Date: 2 January 2027 (Saturday)
- Venue: Kolhapur — exact venue to be announced
- Time: To be announced

The countdown reaches the beginning of 2 January 2027 in India. The actual event time remains TBD and is displayed as “To be announced”.

## Replace the demo couple photos

1. Put the real photos in `assets/gallery/`.
2. Open `script.js` and find the `galleryPhotos` array near the top.
3. Replace the demo file paths with your photo paths. Add as many entries as needed; the gallery has no fixed photo limit.
4. Replace the hero photo by changing the image source in `index.html` (`assets/gallery/demo-couple-01.jpg`).

The gallery supports click-to-enlarge, previous/next navigation, and keyboard arrows.

## Change event details later

The date, venue, and time labels are in `index.html` and the matching Marathi/English strings are in the `translations` object at the top of `script.js`. The event countdown target is in the `updateCountdown()` function in `script.js`.

## Notes

The sample couple photos are AI-generated illustrative demo images cropped from invitation mockups. They are placeholders and are not the actual couple.
