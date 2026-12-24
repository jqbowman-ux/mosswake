# Mosswake

![Pip, a cream-colored creature with a sprout on its head](apple-touch-icon.png)

Tend a flowering island, feed Pip and Mallow, and listen for their answer when you hum. A day lasts six minutes. Try ringing the three original flowers from left to right.

## Publish on GitHub Pages

1. Extract the ZIP. Create a GitHub repository such as `Mosswake` with Pages available.
2. Upload the extracted files using **Add file → Upload files** or the upload link in an empty repository. Keep `index.html`, `sw.js`, the manifest and all four PNG files together at the repository root. Commit to `main`. The hidden `.nojekyll` file is optional for these filenames.
3. Open **Settings → Pages**. Under **Build and deployment**, select **Deploy from a branch**, then **main** and **/ (root)**. Save.
4. When deployment completes, open the published site link shown in Pages. For a project named Mosswake it typically looks like `https://USERNAME.github.io/Mosswake/`.

The game needs no build step, API keys, accounts for players, or external assets. A public repository makes the source visible. Check the site's visibility before publishing.

## Play on iPad

Open the published link in Safari and use **Share → Add to Home Screen**. Launch it once from the Home Screen while online so the game can cache its files. Turn sound on with the speaker button. Tap the little house or book to cycle through memories and friendship counts. Each tap shows one line in the game.

## Play together

- Drag the big strawberry on **Feed** to a friend. You can also tap **Feed**, then tap a friend. The button always has another berry.
- Pick a berry from the plant the same way. Watch the friends chew and send up hearts.
- Tap a friend to cuddle, tap the moss to lead them, or tap **Hum** to gather them.
- Rain and sunshine help new bells grow. Feeding and singing count toward friendship. More friends can move in after two and five growth cycles once each current resident has at least three shared moments.

## Updating an existing island

Replace the old files in the same repository. Keep the same URL, browser and site data to retain saves. This version keeps existing names and removes the name editor and pop-up journal. Reload online to let the new offline cache install.

Progress lives in browser storage on the device. A different hosting domain, browser, or standalone app may have a separate save. Clearing site data can erase progress and offline files. The game does not sync saves.

## Local testing and updates

Open `index.html` to play directly. For offline cache testing, run `python -m http.server 8000` in this folder and open `http://localhost:8000/`. Service workers require HTTPS or localhost.

Game logic, art, styles and synthesized audio live in `index.html`. If you change cached assets, update the asset list as needed and increment the cache version in `sw.js`. The worker tries the network first and falls back to a local copy when disconnected. Keep the same hosting address and save key for future updates.
