
"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState
} from "react";
import type { ReactNode } from "react";
import type { CartItem, Product } from "@/types/product";

interface CartContextValue {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  isLoaded: boolean;
  addToCart: (product: Product, quantity?: number) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | undefined>(
  undefined
);

const STORAGE_KEY = "eleniyan-gadgets-cart";

export function CartProvider({
  children
}: {
  children: ReactNode;
}) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(STORAGE_KEY);

      if (savedCart) {
        const parsed = JSON.parse(savedCart);

        if (Array.isArray(parsed)) {
          setItems(parsed);
        }
      }
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (!isLoaded) return;

    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, isLoaded]);

  const addToCart = useCallback(
    (product: Product, quantity = 1) => {
      if (product.status !== "Available" || product.stockQuantity < 1) {
        return;
      }

      const amount = Math.max(
        1,
        Math.floor(Number.isFinite(quantity) ? quantity : 1)
      );

      setItems((currentItems) => {
        const existing = currentItems.find(
          (item) => item.product.id === product.id
        );

        if (existing) {
          return currentItems.map((item) =>
            item.product.id === product.id
              ? {
                  ...item,
                  product,
                  quantity: Math.min(
                    item.quantity + amount,
                    product.stockQuantity
                  )
                }
              : item
          );
        }

        return [
          ...currentItems,
          {
            product,
            quantity: Math.min(amount, product.stockQuantity)
          }
        ];
      });
    },
    []
  );

  const updateQuantity = useCallback(
    (productId: string, quantity: number) => {
      if (!Number.isFinite(quantity)) return;

      const amount = Math.floor(quantity);

      if (amount < 1) {
        setItems((currentItems) =>
          currentItems.filter(
            (item) => item.product.id !== productId
          )
        );
        return;
      }

      setItems((currentItems) =>
        currentItems.map((item) =>
          item.product.id === productId
            ? {
                ...item,
                quantity: Math.min(
                  amount,
                  item.product.stockQuantity
                )
              }
            : item
        )
      );
    },
    []
  );

  const removeFromCart = useCallback((productId: string) => {
    setItems((currentItems) =>
      currentItems.filter(
        (item) => item.product.id !== productId
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const itemCount = useMemo(
    () => items.reduce((total, item) => total + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () =>
      items.reduce(
        (total, item) => total + item.product.price * item.quantity,
        0
      ),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      itemCount,
      subtotal,
      isLoaded,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart
    }),
    [
      items,
      itemCount,
      subtotal,
      isLoaded,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart
    ]
  );

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error(
      "useCart must be used inside a CartProvider."
    );
  }

  return context;
}
