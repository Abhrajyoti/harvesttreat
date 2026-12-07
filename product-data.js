window.HARVEST_PRODUCTS = [];
window.HARVEST_PRODUCTS_READY = fetch(new URL("content/products.json", document.baseURI))
  .then((response) => {
    if (!response.ok) throw new Error("Could not load the product catalogue.");
    return response.json();
  })
  .then((catalogue) => {
    window.HARVEST_PRODUCTS.push(...(catalogue.products || []));
    return window.HARVEST_PRODUCTS;
  });
