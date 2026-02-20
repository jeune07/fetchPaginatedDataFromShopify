# JSON to CSV Product Exporter

![Node.js](https://img.shields.io/badge/node-%3E%3D18-339933?logo=node.js&logoColor=white)
![License: ISC](https://img.shields.io/badge/license-ISC-blue.svg)
![Output](https://img.shields.io/badge/output-CSV-ff9800)

A simple Node.js script that fetches paginated product data from a Shopify-style products endpoint and exports product variants to a CSV file.

## What it does

- Calls a Shopify-style endpoint from `PRODUCTS_API_BASE_URL`
- Expected format: `https://your-store.example.com/products.json?limit=250&page=<n>`
- Loops through all pages until no products are returned
- Flattens each product's variants into CSV rows
- Exports these columns:
  - `Product Title`
  - `Variant`
  - `SKU`
  - `Price`
- Saves output to `products.csv` (with UTF-8 BOM for Excel compatibility)

## Project structure

- `extract.js` - main script
- `products.csv` - generated output file (ignored by git)
- `package.json` - dependencies and project metadata

## Requirements

- Node.js 18+ (recommended)
- npm

## Installation

```bash
npm install
```

## Usage

Set your API endpoint, then run:

```bash
$env:PRODUCTS_API_BASE_URL="https://your-store.example.com/products.json?limit=250"
node extract.js
```

You should see logs like:

```text
Fetching page 1...
Fetching page 2...
...
Successfully saved to products.csv
```

## Example CSV output (synthetic)

```csv
Product Title,Variant,SKU,Price
"Sample Product A","Standard","SAMPLE-001",9.99
```

## How it works

1. Reads the base endpoint from `PRODUCTS_API_BASE_URL` (or uses a placeholder URL)
2. Fetches products page by page (`limit=250`)
3. Stops when a page returns no products
4. Converts every variant into one CSV row
5. Writes final CSV to `products.csv`

## Customization

You can edit `extract.js` to:

- Add/remove exported fields inside `allVariants.push(...)`
- Rename the output file in `fs.writeFileSync(...)`

## Troubleshooting

- **Network/API errors**: script logs the failing page and error message, then stops.
- **Empty CSV**: verify the endpoint returns products in `response.data.products` format.
- **Encoding issues in Excel**: file already includes BOM (`\uFEFF`) to improve compatibility.

## License

ISC (see `package.json`)
