import ProductCard from "@/components/products/productCard";
import { Suspense } from "react";

async function Productspage() {
  return (
    <>
      <h1>hellloooo</h1>
      <Suspense
        fallback={<h1 className="text-center text-red-500">wait.........</h1>}
      >
        <ProductCard />;
      </Suspense>
    </>
  );
}

export default Productspage;
