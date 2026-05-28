const API_URL =
  "https://fakestoreapi.com/products";

/* FETCH PRODUCTS */

export async function getProducts() {

  try {

    const response =
      await fetch(API_URL);

    if (!response.ok) {

      throw new Error(
        "Failed to fetch products"
      );

    }

    return await response.json();

  }

  catch (error) {

    return `
      <h2>${error.message}</h2>
    `;

  }

}