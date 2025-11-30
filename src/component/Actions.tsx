import type { Product } from "./ProductSection";
import ProductSection from "./ProductSection";
import CartSection from "./CartSection";
import { useContext } from "react";
import { ItemsContext, ItemsDispatchContext } from "../Context/CartContext";


const Actions: React.FC = () => {

  const items = useContext(ItemsContext);
  const dispatch = useContext(ItemsDispatchContext);

  function handleAddToCart(product: Product) {
    dispatch({ type: "ADD_ITEM", payload: product });
  }

  function handleAddMore(id: number) {
    dispatch({ type: "ADD_MORE", payload: id });
  }

  function handleLess(id: number) {
    dispatch({ type: "LESS", payload: id });
  }

  function handleDeleteItem(id: number) {
    dispatch({ type: "DELETE", payload: id });
  }

  return (
    <>      
      <div className="grid grid-cols-3 gap-2 md:gap-4 lg:gap-8 mx-auto p-2 md:p-6 lg:p-8">
        <div className="col-span-2 w-full">
          <ProductSection onAddCart={handleAddToCart} />
        </div>

        <div className="col-span-1 w-full">
          <CartSection
            items={items}
            onDelete={handleDeleteItem}
            onAddMore={(item) => handleAddMore(item)}
            onLess={(item) => handleLess(item)}
          />
        </div>
      </div>
    </>
  );
};

export default Actions;
