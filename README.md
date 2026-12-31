# Loopcade Kit

[Download v1.0.0](https://github.com/Zeatrex01/loopcade-kit/archive/refs/tags/v1.0.0.zip) · [Roadmap](ROADMAP.md) · [Türkçe](BASLA.md) · [Loopcade](https://loopcade.games)

[Loopcade](https://loopcade.games) is a web arcade. Players open a game in their browser, play a round and compete for scores on supported games. Developers build locally and submit a web package for review.

<a id="local-by-default"></a>

**Loopcade Kit** gives you a playable TypeScript game, a modular 2D engine and the Loopcade SDK. Use your own code editor or give a coding agent [START.md](START.md). You can play and build without an account, a dedicated game editor or a test report.

| Where are you starting? | First step |
| --- | --- |
| An idea or an early prototype | [Run Paw Dash](#five-minute-start) in a new folder. Change one rule and play again. |
| A working game | [Connect the SDK](#add-the-sdk-to-a-game-you-already-have) on a copy. Keep your engine, controls and game ID. |

## Five-minute start

Extract the [Kit ZIP](https://github.com/Zeatrex01/loopcade-kit/archive/refs/tags/v1.0.0.zip) and open a terminal beside `package.json`. Use [Node.js](https://nodejs.org) 22.15 or newer.

```sh
npm ci
npm run dev
```

<img src="public/cover.png" align="right" width="250" alt="Paw Dash, the included three-lane runner">

Open the local URL printed by Vite. In **Paw Dash**, tap left or right to catch fish and dodge boxes. Arrow keys work too.

**Make your first change.** In [config.ts](src/game/config.ts), lower `startSpeed` from `420` to `320`. Restart the round and compare the pace. The sample uses English by default and switches to Turkish for Turkish players.

<br clear="right">

## Make it your game

| Layer | What you can use |
| --- | --- |
| [Game](src/game/) | Replace the sample rules, scenes and [artwork](CONTENT.md). |
| [2D engine](src/engine/) | Choose the modules you need for input, scenes, audio, animation timing and object pooling. |
| [SDK 1.5.1](SDK.md) | Connect to the host, handle pause and resume, and send a score once per round. |
| [Optional checks](QA.md) | Inspect a round, frame times or [Android controls](DEVICE.md). Reports stay local. |

The sample keeps preferences and the best score in memory until reload. Your game chooses how to handle progress.

## Add the SDK to a game you already have

Start with the [integration guide](INTEGRATION.md) or get the [standalone SDK](https://github.com/Zeatrex01/loopcade-sdk). The SDK connects your existing game to Loopcade. You can keep your current renderer and build process.

## Prepare a game for submission

Set your own ID, title, target and version in [loopcade.json](public/loopcade.json). Replace the sample cover and screenshots. Keep the manifest’s `kit` field aligned with the SDK script.

| Command | Output |
| --- | --- |
| `npm run build` | Web game in `dist/` |
| `npm run build:offline` | Offline package in `dist-offline/` |

Zip the **contents** of one output folder with `index.html` and `loopcade.json` at the root. With developer access, [upload the ZIP](https://loopcade.games/gelistirici.html), play the preview and submit it for review. Keep source files, private logs and device links out of the upload.

## Commands

Run `npm run modules -- list` to explore the engine. Use `npm run check` or `npm run check:offline` for an optional package check. For a phone on your local network, use `npm run dev -- --host` on a trusted network.

## More

[Mobile UI](MOBILE.md) · [Scenes](SCENES.md) · [Project structure](STRUCTURE.md) · [Package records](PROTECTION.md) · [Versions](WORKFLOW.md#compatibility)

## Feedback

[Report an issue](https://github.com/Zeatrex01/loopcade-kit/issues/new/choose) with your Kit version and steps to reproduce it. For sensitive issues, use [private reporting](SECURITY.md).

## License

The Kit code and [Paw Dash sample artwork](MEDIA.md) are available under the [MIT license](LICENSE). Retain the copyright and license notice. The Loopcade name and logo remain outside this grant. Use your own game’s cover and screenshots for a submission. Document replacement assets in [CONTENT.md](CONTENT.md).
