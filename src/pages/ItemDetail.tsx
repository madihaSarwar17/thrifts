import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import type { Item } from '../types';
import { loadItem, formatPrice } from '../lib/shop';
import { useCart } from '../context/CartContext';
import Notice from '../components/Notice';

export default function ItemDetail() {
  const { id } = useParams<{ id: string }>();
  const { dispatch, qtyOf } = useCart();
  const [item, setItem] = useState<Item | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'failed'>('loading');

  useEffect(() => {
    setStatus('loading');
    loadItem(Number(id))
      .then((found) => {
        setItem(found);
        setStatus('ready');
      })
      .catch(() => setStatus('failed'));
  }, [id]);

  if (status === 'loading') return <Notice text="Finding that piece..." />;
  if (status === 'failed' || !item) return <Notice tone="error" text="We could not find that piece." />;

  const inBag = qtyOf(item.id);
  const soldOut = inBag >= item.stock;

  return (
    <main className="mx-auto max-w-5xl px-5 py-8">
      <Link to="/" className="text-sm text-moss hover:underline">
        &larr; Keep browsing
      </Link>

      <div className="mt-4 grid gap-8 md:grid-cols-2">
        <img
          src={item.photo}
          alt={item.name}
          className="max-h-[34rem] w-full rounded-lg border border-stone-300 bg-white object-contain"
        />

        <div>
          <p className="text-sm uppercase tracking-wide text-clay">{item.group}</p>
          <h1 className="mt-1 font-display text-3xl leading-tight">{item.name}</h1>
          <p className="mt-3 text-2xl font-semibold text-moss">{formatPrice(item.price)}</p>

          <dl className="mt-5 grid grid-cols-3 gap-3 text-center text-sm">
            <div className="rounded-md bg-white p-3 ring-1 ring-stone-300">
              <dt className="text-stone-500">Size</dt>
              <dd className="font-semibold">{item.size}</dd>
            </div>
            <div className="rounded-md bg-white p-3 ring-1 ring-stone-300">
              <dt className="text-stone-500">Condition</dt>
              <dd className="font-semibold">{item.condition}</dd>
            </div>
            <div className="rounded-md bg-white p-3 ring-1 ring-stone-300">
              <dt className="text-stone-500">In stock</dt>
              <dd className="font-semibold">{item.stock}</dd>
            </div>
          </dl>

          <p className="mt-5 leading-relaxed text-stone-700">{item.about}</p>

          <button
            disabled={soldOut}
            onClick={() => dispatch({ type: 'bag/add', item })}
            className="mt-6 w-full cursor-pointer rounded-md bg-moss py-3 font-medium text-white transition hover:bg-clay disabled:cursor-not-allowed disabled:bg-stone-300"
          >
            {soldOut ? 'All pieces are in your bag' : 'Add to bag'}
          </button>
          {inBag > 0 && (
            <p className="mt-2 text-center text-sm text-stone-600">
              You have {inBag} in your bag.
            </p>
          )}
        </div>
      </div>
    </main>
  );
}
