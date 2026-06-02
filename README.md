# Contracts Generation

A standalone static web app for generating vacant land contract PDFs from the 2026 contract template.

## What it does

- Captures buyer, purchase price, property, escrow, acceptance, and closing details.
- Keeps the default seller and Landsel escrow information from the sample contract.
- Applies checkbox defaults from the executed sample contract.
- Fills the included `assets/vacant-land-contract-2026.pdf` template and downloads a contract PDF.

## Run locally

```sh
python3 -m http.server 4173
```

Then open `http://localhost:4173/`.
