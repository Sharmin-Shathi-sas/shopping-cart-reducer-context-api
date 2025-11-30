import React from "react";

export type CartItems = {
  id: number;
  title: string;
  price: number;
  image: string;
  quantity: number;
  count: number
};

type Props = {
  items: CartItems[];
  onDelete: (id: number) => void;
  onAddMore: (id: number) => void;
  onLess: (id: number) => void;
};

const CartSection: React.FC<Props> = ({ items, onDelete, onAddMore, onLess}) => {
  return (
    <div className="mx-auto px-2">
      {items.length === 0 ? (
        <p>Empty cart</p>
      ) : (
        items.map((item) => (
          <div key={item.id} className="mb-8">
            <img className="h-36 w-36 mx-auto" src={item.image} alt={item.title} />
            <div>
              <h1>{item.title}</h1>
              <p>{item.price * item.quantity}</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid grid-cols-3 border-2 border-gray-300 rounded-lg">
                <button onClick={() => onAddMore(item.id)}>+</button>
                <p className="text-center flex justify-center items-center border-x-2 border-gray-300">{item.quantity}</p>
                <button onClick={() => onLess(item.id)}>-</button>
              </div>
              <button onClick={() => onDelete(item.id)} className="bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600 transition">Delete</button>
              
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default CartSection;
