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

interface ShopifySyncedProduct {
  id: string;
  title: string;
  handle: string;
  description?: string;
  descriptionHtml?: string;
  imageUrl: string | null;
  images?: string[];
  variantId?: string;
  availableForSale?: boolean;
  price?: number;
  compareAtPrice?: number;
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
  shopifyProducts: Record<string, ShopifySyncedProduct>;
  shopifyLoading: boolean;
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
  const [shopifyProducts, setShopifyProducts] = useState<Record<string, ShopifySyncedProduct>>({});
  const [shopifyLoading, setShopifyLoading] = useState(true);

  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Hydrate cached Shopify products immediately to prevent flicker on refresh, then refresh live
  useEffect(() => {
    try {
      const cached = localStorage.getItem('bluefin_shopify_cache_v1');
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed?.imgMap && Object.keys(parsed.imgMap).length > 0) {
          setShopifyImages(parsed.imgMap);
        }
        if (parsed?.prodMap && Object.keys(parsed.prodMap).length > 0) {
          setShopifyProducts(parsed.prodMap);
          setShopifyLoading(false);
        }
      }
    } catch {
      // ignore storage errors
    }

    async function syncShopifyData() {
      try {
        const products = await getShopifyProducts();
        const imgMap: Record<string, string> = {};
        const prodMap: Record<string, ShopifySyncedProduct> = {};

        for (const p of products) {
          // Match by title first (most accurate when merchant edits product title in Shopify Admin), then handle
          const key = p.title.includes('1000')
            ? '1000'
            : p.title.includes('500')
              ? '500'
              : p.handle.includes('1000')
                ? '1000'
                : p.handle.includes('500')
                  ? '500'
                  : null;

          if (key) {
            prodMap[key] = p;
            prodMap[`bf-${key}`] = p;
            if (p.imageUrl) {
              imgMap[key] = p.imageUrl;
              imgMap[`bf-${key}`] = p.imageUrl;
            }
          }
        }

        if (Object.keys(prodMap).length > 0) {
          setShopifyProducts(prodMap);
          setShopifyImages(imgMap);
          try {
            localStorage.setItem('bluefin_shopify_cache_v1', JSON.stringify({ imgMap, prodMap }));
          } catch {
            // ignore storage errors
          }
          setCart(prev =>
            prev.map(item => {
              const live = prodMap[item.id];
              if (!live) return item;
              return {
                ...item,
                name: live.title || item.name,
                img: live.imageUrl || item.img,
                price: typeof live.price === 'number' ? live.price : item.price,
                variantId: live.variantId || item.variantId,
              };
            })
          );
        }
      } catch (e) {
        console.warn('Could not sync products from Shopify Storefront API:', e);
      } finally {
        setShopifyLoading(false);
      }
    }

    syncShopifyData();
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
        shopifyImages,
        shopifyProducts,
        shopifyLoading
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
