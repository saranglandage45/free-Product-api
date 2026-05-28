import { renderProducts }
  from "./products.js";

import { renderProductDetails }
  from "./productDetails.js";

const app =
  document.getElementById("app");

export async function router() {

  const hash =
    window.location.hash || "#/";

  /* HOME */

  if (hash === "#/") {

    app.innerHTML = `
      <section>

        <h2>
          Welcome to ShopSphere
        </h2>

        <p>
          Modern E-Commerce Catalog
        </p>

      </section>
    `;

  }

  /* PRODUCTS */

  else if (hash === "#/products") {

    app.innerHTML =
      await renderProducts();

  }

  /* PRODUCT DETAILS */

  else if (
    hash.startsWith("#/product/")
  ) {

    const id =
      hash.split("/")[2];

    app.innerHTML =
      await renderProductDetails(id);

  }

}