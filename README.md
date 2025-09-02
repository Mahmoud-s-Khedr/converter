# Converter CLI

A Node.js CLI tool for converting between HTML, Markdown, DOCX, and PDF formats using TypeScript.

## Features
- Convert Markdown or DOCX to HTML
- Convert HTML to Markdown, DOCX, or PDF
- Supports batch conversion via CLI

## Usage

### Install dependencies
```bash
npm install
```

### Run the CLI
```bash
node src/index.js convert <inputFile> <outputFile>
```

- Supported input formats: `.md`, `.docx`, `.html`
- Supported output formats: `.md`, `.docx`, `.pdf`

### Examples
Convert Markdown to PDF:
```bash
node src/index.js convert input.md output.pdf
```

Convert DOCX to Markdown:
```bash
node src/index.js convert input.docx output.md
```

Convert HTML to DOCX:
```bash
node src/index.js convert input.html output.docx
```

## Dependencies
- [mammoth](https://www.npmjs.com/package/mammoth) (DOCX to HTML)
- [marked](https://www.npmjs.com/package/marked) (Markdown to HTML)
- [node-html-markdown](https://www.npmjs.com/package/node-html-markdown) (HTML to Markdown)
- [html-to-docx](https://www.npmjs.com/package/html-to-docx) (HTML to DOCX)
- [puppeteer-core](https://www.npmjs.com/package/puppeteer-core) (HTML to PDF)

## License
MIT