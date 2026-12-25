# og-gen-cli

Turn a page running on localhost into a 1200 × 630 PNG for a link preview. Built with TypeScript and Playwright.

Suppose you’re working on a pricing page at `http://localhost:3000/pricing`. With the CLI installed and your dev server running, run:

```sh
og-gen-cli --port 3000 --route /pricing --output ./previews
```

Open `./previews/og-image.png` to see the result. The command creates the directory if needed. It always writes the same filename, so use a different directory for each preview you want to keep.

## Setup

The package declares Node.js 18 or newer. Use a supported Node.js release. The install script downloads Chromium through Playwright.

```sh
npm install -g og-gen-cli
```

To keep the CLI local to one project, use `npm install --save-dev og-gen-cli` instead and run `npx og-gen-cli -p 3000`.

To contribute, run `npm ci` and `npm run build` from the repository root, then `node bin/og-gen.js -p 3000`. Use `npm run dev` to recompile on changes.

## Options

| Flag | Meaning | Default |
| --- | --- | --- |
| `-p`, `--port` | Port on localhost | Required |
| `-r`, `--route` | Path beginning with `/` | `/` |
| `-o`, `--output` | Directory for `og-image.png` | `./OG` |

## What gets captured?

The CLI checks the server root first. Chromium then opens the requested route in a fresh browser session, waits for network activity to settle, and gives animations one more second. It captures the viewport, so put anything you want in the preview above the fold.

If the command fails on a working route, check whether `/` also returns a successful response. If the PNG shows a login page, try a public route with sample data. The CLI creates the image; you still need to publish it and set `og:image` on your page.

The [argument parser](src/cli.ts), [capture logic](src/index.ts) and [dimensions and timeouts](src/types.ts) are separate files.

## License

[MIT](LICENSE)
