import type { CartItems } from "./CartSection";
import type { Product } from "./ProductSection";

type Action =
  | { type: "ADD_ITEM"; payload: Product }
  | { type: "ADD_MORE"; payload: number }
  | { type: "LESS"; payload: number }
  | { type: "DELETE"; payload: number };

export const cartReducer = (state: CartItems[], action: Action): CartItems[] => {
  switch (action.type) {
    case "ADD_ITEM": {
      const isPresent = state.find((p) => p.id === action.payload.id);
      {
        if (isPresent) {
          return state;
        } else {
          const newItem: CartItems = {
            id: action.payload.id,
            title: action.payload.title,
            price: action.payload.price,
            image: action.payload.image,
            quantity: 1,
          };
          return [...state, newItem];
        }
      }
    }
    case "ADD_MORE": {
       return state.map((item) =>
        item.id === action.payload ? { ...item, quantity: item.quantity + 1 } : item
      );
    }
    case "LESS": {
       return state.map((item) =>
        item.id === action.payload ? { ...item, quantity: item.quantity - 1 } : item
      );
    }
    case "DELETE": {
       return state.filter((item) => item.id !== action.payload);
    }
    default:
        return state;
  }
};
