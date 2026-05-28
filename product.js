import { getProducts }
  from "./api.js";

export async function renderProducts() {

  const products =
    await getProducts();

  return `

    <section>

      <h2>Products</h2>

      <div class="products-grid">

        ${products.map(product => `

          <article class="card">

            <img
              src="${product.image}"
              alt="${product.title}"
            />

            <h3>
              ${product.title}
            </h3>

            <p>
              $${product.price}
            </p>

            <a
              href="#/product/${product.id}"
              class="btn"
            >
              View Details
            </a>

          </article>

        `).join("")}

      </div>

    </section>

  `;

}