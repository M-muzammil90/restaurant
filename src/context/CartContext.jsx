import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const savedCart = localStorage.getItem("restaurant_cart");
      return savedCart ? JSON.parse(savedCart) : [];
    } catch (error) {
      console.error("Cart loading error:", error);
      return [];
    }
  });

  // Save cart in localStorage
  useEffect(() => {
    localStorage.setItem(
      "restaurant_cart",
      JSON.stringify(cartItems)
    );
  }, [cartItems]);

  // ---------------------------------------------------------
  // ADD TO CART
  // ---------------------------------------------------------

  const addToCart = (product, quantity = 1) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find(
        (item) => String(item.id) === String(product.id)
      );

      if (existingItem) {
        return prevItems.map((item) =>
          String(item.id) === String(product.id)
            ? {
                ...item,
                quantity: item.quantity + quantity,
              }
            : item
        );
      }

      return [
        ...prevItems,
        {
          ...product,
          quantity,
        },
      ];
    });
  };

  // ---------------------------------------------------------
  // INCREASE QUANTITY
  // ---------------------------------------------------------

  const increaseQuantity = (id) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        String(item.id) === String(id)
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      )
    );
  };

  // ---------------------------------------------------------
  // DECREASE QUANTITY
  // ---------------------------------------------------------

  const decreaseQuantity = (id) => {
    setCartItems((prevItems) =>
      prevItems
        .map((item) =>
          String(item.id) === String(id)
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // ---------------------------------------------------------
  // REMOVE ITEM
  // ---------------------------------------------------------

  const removeFromCart = (id) => {
    setCartItems((prevItems) =>
      prevItems.filter(
        (item) => String(item.id) !== String(id)
      )
    );
  };

  // ---------------------------------------------------------
  // CLEAR CART
  // ---------------------------------------------------------

  const clearCart = () => {
    setCartItems([]);
  };

  // ---------------------------------------------------------
  // TOTAL ITEMS
  // ---------------------------------------------------------

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // ---------------------------------------------------------
  // SUBTOTAL
  // ---------------------------------------------------------

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // ---------------------------------------------------------
  // DELIVERY
  // ---------------------------------------------------------

  const deliveryFee = subtotal > 0 ? 150 : 0;

  // ---------------------------------------------------------
  // GRAND TOTAL
  // ---------------------------------------------------------

  const grandTotal = subtotal + deliveryFee;
const value = {
  cartItems,
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart,

  // Cart count
  totalItems,
  itemCount: totalItems,

  subtotal,
  deliveryFee,
  grandTotal,
};

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

// ---------------------------------------------------------
// CUSTOM HOOK
// ---------------------------------------------------------

export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error(
      "useCart must be used inside CartProvider"
    );
  }

  return context;
};