'use client';
import React, { createContext, useContext, useState, useEffect } from 'react';
import { getShopifyProducts } from '@/lib/shopify';

export interface CartItem {
  id: string;
  variantId?: string; // Shopify Variant GID, e.g. gid://shopify/ProductVariant/...
  name: string;
  price: number;
  strength: string;
  img: string;
  qty: number;
}

interface CartContextType {
  cart: CartItem[];
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  addToCart: (item: Omit<CartItem, 'qty'> & { qty?: number }) => void;
  changeQty: (id: string, delta: number) => void;
  removeFromCart: (id: string) => void;
  totalItems: number;
  subtotal: number;
  toast: string | null;
  showToast: (msg: string) => void;
  shopifyImages: Record<string, string>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const SHOPIFY_VARIANTS = {
  'bf-1000': 'gid://shopify/ProductVariant/51074122580054',
  'bf-500': 'gid://shopify/ProductVariant/51074166063190',
  '1000': 'gid://shopify/ProductVariant/51074122580054',
  '500': 'gid://shopify/ProductVariant/51074166063190',
} as const;

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [shopifyImages, setShopifyImages] = useState<Record<string, string>>({});

  const [cart, setCart] = useState<CartItem[]>([
    {
      id: 'bf-1000',
      variantId: SHOPIFY_VARIANTS['bf-1000'],
      name: 'Bluefin Omega 3 Fish Oil 1000 mg',
      price: 990,
      strength: 'EPA 180 mg | DHA 120 mg',
      img: '/assets/product_1000mg_fullview.png',
      qty: 1
    }
  ]);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Dynamically fetch live images from Shopify
  useEffect(() => {
    async function syncShopifyImages() {
      try {
        const products = await getShopifyProducts();
        const imgMap: Record<string, string> = {};

        for (const p of products) {
          if (p.imageUrl) {
            if (p.handle.includes('1000')) {
              imgMap['1000'] = p.imageUrl;
              imgMap['bf-1000'] = p.imageUrl;
            } else if (p.handle.includes('500')) {
              imgMap['500'] = p.imageUrl;
              imgMap['bf-500'] = p.imageUrl;
            }
          }
        }

        if (Object.keys(imgMap).length > 0) {
          setShopifyImages(imgMap);
          // Update cart items if they match
          setCart(prev =>
            prev.map(item => {
              const liveImg = imgMap[item.id];
              return liveImg ? { ...item, img: liveImg } : item;
            })
          );
        }
      } catch (e) {
        console.warn('Could not sync images from Shopify Storefront API:', e);
      }
    }

    syncShopifyImages();
  }, []);

  const totalItems = cart.reduce((s, i) => s + i.qty, 0);
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const addToCart = (item: Omit<CartItem, 'qty'> & { qty?: number }) => {
    const variantId = item.variantId || SHOPIFY_VARIANTS[item.id as keyof typeof SHOPIFY_VARIANTS];
    const liveImg = shopifyImages[item.id] || item.img;
    setCart(prev => {
      const idx = prev.findIndex(c => c.id === item.id);
      if (idx > -1) {
        const copy = [...prev];
        copy[idx].qty += item.qty || 1;
        if (!copy[idx].variantId && variantId) copy[idx].variantId = variantId;
        if (liveImg && copy[idx].img !== liveImg) copy[idx].img = liveImg;
        return copy;
      }
      return [...prev, { ...item, img: liveImg, variantId, qty: item.qty || 1 }];
    });
    showToast(`Added ${item.name} to cart`);
    setCartOpen(true);
  };

  const changeQty = (id: string, delta: number) => {
    setCart(prev =>
      prev.flatMap(c => {
        if (c.id !== id) return [c];
        const newQty = c.qty + delta;
        return newQty <= 0 ? [] : [{ ...c, qty: newQty }];
      })
    );
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(c => c.id !== id));
    showToast('Item removed from cart');
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        cartOpen,
        setCartOpen,
        addToCart,
        changeQty,
        removeFromCart,
        totalItems,
        subtotal,
        toast,
        showToast,
        shopifyImages
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
