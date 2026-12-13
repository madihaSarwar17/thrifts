// One second-hand piece (or a ready-made outfit) in the shop.
export interface Item {
  id: number;
  name: string;
  group: string;      // category, for example "skirts"
  size: string;
  condition: string;  // "Like new", "Good" or "Vintage"
  stock: number;      // how many of this piece we have
  price: number;      // in Pakistani rupees
  about: string;
  photo: string;      // picture path
}
