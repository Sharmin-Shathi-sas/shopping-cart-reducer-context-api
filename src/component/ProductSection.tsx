import { useEffect, useState } from "react";

export type Rating ={
  count: number
}

export type Product = {
  id: number;
  title: string;
  price: number;
  image: string;
  rating: Rating;
  totalPrice: number
};

export type Props = {
    onAddCart: (product: Product) => void;
}

const ProductSection: React.FC<Props> = ({onAddCart}) => {
  const [products, setProducts] = useState<Product[]>([]);
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product) => (
        <div key={product.id} className="rounded shadow-lg text-center p-4 bg-gray-200">
          <div className="h-72">
            <img className="h-36 w-36 mx-auto" src={product.image} alt="" />
            <h1>Name :{product.title}</h1>
            <p>{product.price}</p>
            <p>{product.rating.count}</p>
          </div>
          <div className="flex items-baseline justify-center my-1">
            <button onClick={() => onAddCart(product)}  className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition">
              Add to cart
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductSection;
