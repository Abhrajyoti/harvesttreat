import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const root = process.cwd();
const template = await readFile(resolve(root, "product.html"), "utf8");
const catalogue = JSON.parse(await readFile(resolve(root, "content/products.json"), "utf8"));

for (const product of catalogue.products || []) {
  const directory = resolve(root, "products", product.id);
  const page = template
    .replace("<head>", '<head><base href="../../">')
    .replace("<title>Product details | Harvest Treats</title>", "<title>" + product.name + " | Harvest Treats</title>")
    .replace('  <script src="product-data.js"></script>', "  <script>window.HARVEST_PRODUCT_ID=" + JSON.stringify(product.id) + "</script>\n  <script src=\"product-data.js\"></script>");
  await mkdir(directory, { recursive: true });
  await writeFile(resolve(directory, "index.html"), page);
}
