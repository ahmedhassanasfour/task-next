import Link from "next/link";
import Image from "next/image";

async function ProductCard() {
  const res = await fetch("https://fakestoreapi.com/products");
  const data = await res.json();

  return (
    <div className="grid grid-cols-4 gap-2">
      {data.map((product) => {
        return (
          <div
            key={product.id}
            className="max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700"
          >
            <Link href="#">
              <Image
                className="rounded-t-lg"
                src={product.image}
                alt={product.title}
                width={300}
                height={300}
              />
            </Link>
            <div className="p-5">
              <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                {product.title}
              </h5>

              <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
                {product.description}
              </p>

              <Link
                href={`/products/${product.id}`}
                className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
              >
                Read more
              </Link>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default ProductCard;
