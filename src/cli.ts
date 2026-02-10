#!/usr/bin/env node

import { generateOGImage } from './index.js';
import minimist from 'minimist';
import { CLIArguments } from './types.js';

const args = minimist<CLIArguments>(process.argv.slice(2), {
  alias: {
    p: 'port',
    r: 'route',
    o: 'output'
  },
  default: {
    route: '/',
    output: './OG'
  }
});

function showUsage(): void {
  console.log(`
Usage: npx og-gen-cli --port <port> [options]

Required:
  -p, --port <port>     Port of your local server (e.g., 3000, 5173)

Options:
  -r, --route <path>    Route to screenshot (default: "/")
  -o, --output <dir>    Output directory (default: "./OG")

Examples:
  npx og-gen-cli -p 3000                    # Screenshot localhost:3000/
  npx og-gen-cli -p 5173 -r /about          # Screenshot localhost:5173/about
  npx og-gen-cli --port 8080 --route /blog  # Screenshot localhost:8080/blog
`);
}

async function main(): Promise<void> {
  if (!args.port) {
    console.error('❌ Error: Port is required');
    showUsage();
    process.exit(1);
  }

  try {
    await generateOGImage({
      port: args.port,
      route: args.route || '/',
      outputDir: args.output || './OG'
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.error(`❌ Error: ${message}`);
    process.exit(1);
  }
}

await main();
