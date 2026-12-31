# Connect an existing game

[Kit home](README.md) · [SDK reference](SDK.md)

## Add the SDK to a game you already have

You do not need the template. In the folder that holds your built game's `index.html`:

1. Copy `public/loopcade/sdk-1.5.1.js` from this kit to `loopcade/sdk-1.5.1.js`. Do not change the file: the site checks it.
2. Load it before your own code:

   ```html
   <script src="./loopcade/sdk-1.5.1.js"></script>
   ```

3. Put a `loopcade.json` next to `index.html`:

   ```json
   {
     "kit": "1.5.1",
     "id": "my-game",
     "title": "My Game",
     "version": "1.0.0",
     "target": "mobile",
     "orientation": "portrait",
     "resolution": { "width": 540, "height": 960 },
     "cover": "cover.png"
   }
   ```

4. Call the SDK in four places. `startLoop`, `stopLoop` and `canvas` stand for your own code:

   ```js
   await Loopcade.init({ canvas });       // once, when the game opens
   Loopcade.on('pause', stopLoop);        // the site asks the game to stop
   Loopcade.on('resume', startLoop);

   Loopcade.play();                       // a round starts
   Loopcade.end({ score });               // the round ends
   ```

5. To check an existing build, put a copy in a separate kit’s `dist/` folder and run `npm run verify`.

All calls, saving, recording and downloads: [SDK.md](SDK.md).
