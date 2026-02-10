# OG Gen CLI

A simple CLI tool to generate Open Graph (social media preview) images by taking screenshots of your localhost server.

## Installation

No installation needed! Use directly with npx:

```bash
npx og-gen-cli --port <port>
```

Or install globally:

```bash
npm install -g og-gen-cli
```

## Usage

### Basic Usage

```bash
# Screenshot localhost:3000/ (default route)
npx og-gen-cli --port 3000

# Or with shorthand
npx og-gen-cli -p 3000
```

### Screenshot Specific Route

```bash
# Screenshot localhost:5173/about
npx og-gen-cli -p 5173 -r /about

# Screenshot localhost:8080/blog/my-post
npx og-gen-cli -p 8080 -r /blog/my-post
```

### Custom Output Directory

```bash
# Save to ./assets/og/ instead of ./OG/
npx og-gen-cli -p 3000 -o ./assets/og
```

## Options

| Option | Alias | Required | Default | Description |
|--------|-------|----------|---------|-------------|
| `--port` | `-p` | Yes | - | Port of your local dev server |
| `--route` | `-r` | No | `/` | Route path to screenshot |
| `--output` | `-o` | No | `./OG` | Output directory for the image |

## Requirements

- Node.js >= 18.0.0 (for native fetch API and top-level await)
- Your local dev server must be running

## Output

The tool generates:
- **File**: `og-image.png`
- **Size**: 1200x630px (Open Graph standard)
- **Location**: `./OG/` (or your custom output directory)
- **Format**: PNG

If the file already exists, it will be overwritten.

## Examples

### Next.js (port 3000)
```bash
npm run dev
npx og-gen-cli -p 3000
```

### Vite (port 5173)
```bash
npm run dev
npx og-gen-cli -p 5173
```

### Specific page
```bash
npx og-gen-cli -p 3000 -r /products
```

## Add to package.json scripts

```json
{
  "scripts": {
    "generate-og": "og-gen-cli -p 5173"
  }
}
```

Then run:
```bash
npm run generate-og
```

## Error Handling

The tool will error if:
- Port is not provided
- Server is not running on the specified port
- Server doesn't respond within 5 seconds
- Page fails to load within 30 seconds

## Development

This project is built with **TypeScript** for type safety and better developer experience.

### Setup

```bash
git clone <repository>
cd og-gen-cli
npm install
```

### Build

```bash
# Development (watch mode)
npm run dev

# Production build
npm run build

# Clean build files
npm run clean
```

### Project Structure

```
src/
├── types.ts      # TypeScript interfaces and constants
├── index.ts      # Core screenshot logic
└── cli.ts        # CLI entry point
dist/              # Compiled JavaScript (generated)
```

### Technologies

- **TypeScript 5.7** - Type-safe JavaScript
- **Playwright 1.58** - Browser automation
- **Minimist** - CLI argument parsing
- **ES Modules** - Modern module system
- **Node.js 18+** - Native fetch API and top-level await

## License

MIT
