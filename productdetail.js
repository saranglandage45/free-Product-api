export async function renderProductDetails(id) {

  try {

    const response =
      await fetch(
        `https://fakestoreapi.com/products/${id}`
      );

    const product =
      await response.json();

    return `

      <section class="card">

        <img
          src="${product.image}"
          alt="${product.title}"
        />

        <h2>
          ${product.title}
        </h2>

        <p>
          ${product.description}
        </p>

        <h3>
          $${product.price}
        </h3>

      </section>

    `;

  }

  catch {

    return `
      <h2>
        Failed to load product
      </h2>
    `;

  }

}