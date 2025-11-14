import ProductOverview from "@/components/products/productOverview";

async function getSingleProduct(id) {
  const res = await fetch(`https://fakestoreapi.com/products/${id}`);
  return res.json();
}

async function getAllProducts() {
  const res = await fetch(`https://fakestoreapi.com/products`);
  return res.json();
}

export async function generateStaticParams() {
  const products = await getAllProducts();

  const ids = products.map((product) => ({
    id: product.id.toString(),
  }));

  return ids;
}

async function ProductDetailsPage({ params }) {
  const { id } = await params;
  const product = await getSingleProduct(id);

  return <ProductOverview product={product} />;
}

export default ProductDetailsPage;
