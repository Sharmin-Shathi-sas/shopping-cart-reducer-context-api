import { useReducer } from "react";
import "./App.css";
import ProductView from "./component/ProductView";
import { cartReducer } from "./component/shoppingCartReducer";
import { ItemsContext, ItemsDispatchContext } from "./Context/CartContext";

function App() {

  const [items, dispatch] = useReducer(cartReducer, []);
  return (
    <>
    <ItemsContext.Provider value={items}>
      <ItemsDispatchContext.Provider value = {dispatch}>
      <div>
      <ProductView></ProductView>
      </div>
      </ItemsDispatchContext.Provider>
      </ItemsContext.Provider>
    </>
  );
}

export default App;
