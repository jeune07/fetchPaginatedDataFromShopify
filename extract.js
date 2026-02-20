const axios = require('axios');
const fs = require('fs');
const { Parser } = require('json2csv');

async function fetchProducts() {
    const baseUrl = process.env.PRODUCTS_API_BASE_URL || 'https://your-store.example.com/products.json?limit=250';
    let allVariants = [];
    let page = 1;

    // Keep fetching until the API returns no products
    while (true) {
        console.log(`Fetching page ${page}...`);
        try {
            const response = await axios.get(`${baseUrl}&page=${page}`);
            const products = response.data.products;

            if (!products || products.length === 0) break;

            products.forEach(product => {
                // Each product can have multiple variants
                product.variants.forEach(variant => {
                    allVariants.push({
                        "Product Title": product.title,
                        "Variant": variant.title,
                        "SKU": variant.sku,
                        "Price": variant.price
                    });
                });
            });
            page++;
        } catch (error) {
            console.error(`Error fetching page ${page}:`, error.message);
            break;
        }
    }

    saveToCsv(allVariants);
}

function saveToCsv(data) {
    try {
        const parser = new Parser();
        const csv = parser.parse(data);
        fs.writeFileSync('products.csv', `\uFEFF${csv}`, 'utf8');
        console.log('Successfully saved to products.csv');
    } catch (err) {
        console.error('Error parsing to CSV:', err);
    }
}

fetchProducts();
