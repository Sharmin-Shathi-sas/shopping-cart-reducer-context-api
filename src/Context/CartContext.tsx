import React, { createContext } from "react";

import type { Action } from "../component/shoppingCartReducer";
import type { CartItems } from "../component/CartSection";

export const ItemsContext = createContext<CartItems[]>([]);
export const ItemsDispatchContext = createContext<React.Dispatch<Action>>(() => {})