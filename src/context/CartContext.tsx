import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import type { Dispatch, ReactNode } from 'react';
import type { Item } from '../types';

// One row in the bag.
export interface BagLine {
  id: number;
  name: string;
  photo: string;
  price: number;
  stock: number;
  qty: number;
}

// The bag is an object keyed by item id, for example { 3: {...}, 7: {...} }.
type BagState = Record<number, BagLine>;

export type BagAction =
  | { type: 'bag/add'; item: Item }
  | { type: 'bag/remove'; id: number }
  | { type: 'bag/setQty'; id: number; qty: number }
  | { type: 'bag/clear' };

interface CartValue {
  lines: BagLine[];
  count: number;
  subtotal: number;
  qtyOf: (id: number) => number;
  dispatch: Dispatch<BagAction>;
}

const STORAGE_KEY = 'thriftts-bag-v1';

const CartContext = createContext<CartValue | null>(null);

function bagReducer(state: BagState, action: BagAction): BagState {
  switch (action.type) {
    case 'bag/add': {
      const { item } = action;
      const current = state[item.id];
      if (!current) {
        return {
          ...state,
          [item.id]: {
            id: item.id,
            name: item.name,
            photo: item.photo,
            price: item.price,
            stock: item.stock,
            qty: 1,
          },
        };
      }
      // Thrift pieces are limited, so never go above the stock we have.
      if (current.qty >= current.stock) return state;
      return { ...state, [item.id]: { ...current, qty: current.qty + 1 } };
    }
    case 'bag/remove': {
      const { [action.id]: _removed, ...rest } = state;
      return rest;
    }
    case 'bag/setQty': {
      const current = state[action.id];
      if (!current) return state;
      if (action.qty < 1) {
        const { [action.id]: _gone, ...rest } = state;
        return rest;
      }
      const safeQty = Math.min(action.qty, current.stock);
      return { ...state, [action.id]: { ...current, qty: safeQty } };
    }
    case 'bag/clear':
      return {};
    default:
      return state;
  }
}

function readSavedBag(): BagState {
  try {
    const text = localStorage.getItem(STORAGE_KEY);
    return text ? (JSON.parse(text) as BagState) : {};
  } catch {
    return {};
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [bag, dispatch] = useReducer(bagReducer, undefined, readSavedBag);

  // Keep localStorage in step with the bag.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bag));
  }, [bag]);

  const value = useMemo<CartValue>(() => {
    const lines = Object.values(bag);
    return {
      lines,
      count: lines.reduce((sum, line) => sum + line.qty, 0),
      subtotal: lines.reduce((sum, line) => sum + line.price * line.qty, 0),
      qtyOf: (id: number) => bag[id]?.qty ?? 0,
      dispatch,
    };
  }, [bag]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartValue {
  const value = useContext(CartContext);
  if (value === null) {
    throw new Error('useCart can only be used inside CartProvider');
  }
  return value;
}
