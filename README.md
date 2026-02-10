# 📸 og-gen-cli

Generate Open Graph images from your localhost with one command.

Built with ⚡ TypeScript and 🎭 Playwright.

---

## 🚀 Quick Start

```bash
npx og-gen-cli --port 3000
```

---

## 📦 Installation

```bash
# Global
npm install -g og-gen-cli

# Local dev dependency
npm install --save-dev og-gen-cli
```

---

## 🎯 Usage

```bash
# Basic
npx og-gen-cli -p 3000

# Specific route
npx og-gen-cli -p 5173 -r /about

# Custom output
npx og-gen-cli -p 3000 -o ./assets/og
```

---

## ⚙️ Options

| Option | Alias | Required | Default | Description |
|--------|-------|----------|---------|-------------|
| `--port` | `-p` | ✅ | - | Server port |
| `--route` | `-r` | ❌ | `/` | Route to screenshot |
| `--output` | `-o` | ❌ | `./OG` | Output directory |

---

## 📋 Requirements

- Node.js >= 18.0.0
- Local server running

Chromium installs automatically on first run.

---

## 🎨 Output

- **File:** `og-image.png`
- **Size:** 1200x630px (Open Graph standard)
- **Format:** PNG

---

## 🛠️ Development

```bash
git clone https://github.com/Wiar8/og-gen-cli.git
cd og-gen-cli
npm install
npm run build
npm run dev      # Watch mode
```

---

## 🤝 Contribution

If you have suggestions for improvements or bug fixes, feel free to open a Pull Request!


## 📄 License

This project is licensed under the **MIT License**. See the [LICENSE](./LICENSE) file for more details.


