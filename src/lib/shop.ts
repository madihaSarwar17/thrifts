import type { Item } from '../types';

// BASE_URL keeps the paths correct on localhost and on a hosted site.
const BASE = import.meta.env.BASE_URL;

async function readAllItems(): Promise<Item[]> {
  const response = await fetch(`${BASE}data/items.json`);
  if (!response.ok) {
    throw new Error(`Items file failed to load (${response.status})`);
  }
  const data = await response.json();
  return (data.items as Item[]).map((it) => ({ ...it, photo: BASE + it.photo }));
}

export function loadItems(): Promise<Item[]> {
  return readAllItems();
}

export async function loadItem(id: number): Promise<Item> {
  const items = await readAllItems();
  const match = items.find((it) => it.id === id);
  if (!match) throw new Error('No item with that id');
  return match;
}

export function formatPrice(amount: number): string {
  return `Rs ${amount.toLocaleString('en-PK')}`;
}
