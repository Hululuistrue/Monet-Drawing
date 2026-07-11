<p align="center">
  <img src="apps/web/public/logo/logo.png" width="240" alt="Monet-Drawing logo" />
</p>
<div align="center">
  <h2>
    Monet-Drawing is an all-in-one collaborative whiteboard.
  <br />
  </h2>
</div>

## Feature Overview

- Free and production ready
- Mind maps, flowcharts, and freehand sketching
- Image uploads and asset management
- Plugin-friendly architecture
- Export to PNG, JPG, and Monet-Drawing JSON files
- Automatic saving through browser storage
- Full editing toolset: undo, redo, copy, paste, and more
- Infinite canvas with zoom and pan
- Theme switching, including dark mode
- Mobile-ready UI
- Mermaid syntax to flowchart conversion
- Markdown to mind map conversion

## Why Monet-Drawing?

Monet-Drawing is built for fast visual thinking: sketches, diagrams, mind maps, and canvas notes in one browser workspace.

## Built on Plait

Monet-Drawing is powered by the Plait drawing framework, which also underpins [PingCode Wiki](https://pingcode.com/product/wiki?utm_source=monet-drawing). The plugin system embraces multiple UI frameworks (Angular, React) and rich-text editors (currently Slate), allowing teams to ship modular, reusable functionality for new whiteboard scenarios.

## Repository Outline

```
monet-drawing/
├── apps/
│   └── web                 # Monet-Drawing web app
├── dist/                   # build artifacts
├── packages/
│   ├── drawnix             # Monet-Drawing whiteboard core package
│   ├── react-board         # React view layer
│   └── react-text          # text rendering module
├── package.json
├── ...
└── README.md
└── README_en.md
```

## Quick Start

```
npm install
npm run start
```

## Docker Image

```
docker build -t monet-drawing .
```

## Key Dependencies

- [plait](https://github.com/worktile/plait) — open-source drawing framework
- [slate](https://github.com/ianstormtaylor/slate) — rich text editor framework
- [floating-ui](https://github.com/floating-ui/floating-ui) — toolkit for floating UI elements

## Contributing

Bug reports, feature ideas, and pull requests are all welcome.

## License

[MIT License](https://github.com/Hululuistrue/Monet-Drawing/blob/main/LICENSE)
