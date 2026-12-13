import { Link } from 'react-router-dom';
import type { Item } from '../types';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../lib/shop';

export default function ItemCard({ item }: { item: Item }) {
  const { dispatch, qtyOf } = useCart();
  const inBag = qtyOf(item.id);
  const soldOut = inBag >= item.stock;

  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-stone-300 bg-white">
      <Link to={`/product/${item.id}`} className="relative block">
        <img
          src={item.photo}
          alt={item.name}
          className="aspect-[3/4] w-full object-cover transition duration-300 group-hover:scale-[1.03]"
        />
        <span className="absolute left-2 top-2 rounded bg-white/90 px-2 py-0.5 text-xs font-semibold text-moss">
          {item.condition}
        </span>
      </Link>

      <div className="flex flex-1 flex-col gap-1 p-3">
        <p className="text-xs uppercase tracking-wide text-stone-500">
          {item.group} &middot; Size {item.size}
        </p>
        <Link to={`/product/${item.id}`} className="font-display text-lg leading-snug hover:text-clay">
          {item.name}
        </Link>
        <div className="mt-auto flex items-center justify-between pt-3">
          <span className="font-semibold">{formatPrice(item.price)}</span>
          <button
            disabled={soldOut}
            onClick={() => dispatch({ type: 'bag/add', item })}
            className="cursor-pointer rounded bg-moss px-3 py-1.5 text-sm text-white transition hover:bg-clay disabled:cursor-not-allowed disabled:bg-stone-300"
          >
            {soldOut ? 'All in bag' : 'Add to bag'}
          </button>
        </div>
      </div>
    </article>
  );
}
