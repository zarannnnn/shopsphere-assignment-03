const API_BASE = "https://dummyjson.com";

export async function getProducts(signal) {
  const response = await fetch(`${API_BASE}/products?limit=100`, { signal });
  if (!response.ok) {
    throw new Error("Products could not be loaded. Please try again.");
  }
  const data = await response.json();
  return data.products ?? [];
}

export async function getCategories(signal) {
  const response = await fetch(`${API_BASE}/products/categories`, { signal });
  if (!response.ok) {
    throw new Error("Categories could not be loaded. Please try again.");
  }
  const data = await response.json();
  return data.map((category) =>
    typeof category === "string" ? category : category.slug
  ).filter(Boolean);
}

export function formatPrice(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD"
  }).format(Number(value) || 0);
}