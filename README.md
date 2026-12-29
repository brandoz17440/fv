# FV Pathway & Narrative Generator

Proof of concept for the family violence attendance workflow: it recommends the outcome (FVIR, IR or CAD write-off) from the WAPOL FV reporting requirements and the OneForce Core FV Pathway, checks the Restraining Orders Act 1997 steps, and builds the FVIR, IR or CAD write-off narrative.

**Live:** https://brandoz17440.github.io/fv/

## Use on a phone
- **iPhone (Safari):** open the link, tap Share, then **Add to Home Screen**.
- **Android (Chrome):** open the link, tap the menu, then **Install app** or **Add to Home screen**.

Once opened, it works offline.

## Privacy
Nothing ticked, typed or generated is sent or saved anywhere. The only thing kept on the phone is the settings (view, colours, animations and how you paste). The service worker caches only the app's own files so it can open offline. All job content clears when the app is closed or a new job is started.

## Files
- `index.html`: the whole app (HTML, CSS and JavaScript in one file)
- `manifest.webmanifest`, `sw.js`, `icons/`: install and offline support
- `fonts/`: Atkinson Hyperlegible Next, shipped with the app so it looks the same offline (SIL Open Font License, `fonts/OFL.txt`)
