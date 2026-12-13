import { useEffect, useMemo, useState } from 'react';
import type { Item } from '../types';
import { loadItems } from '../lib/shop';
import { useDebounce } from '../hooks/useDebounce';
import ItemCard from '../components/ItemCard';
import CategoryChips from '../components/CategoryChips';
import Notice from '../components/Notice';

type SortMode = 'newest' | 'low' | 'high';

export default function Shop() {
  const [items, setItems] = useState<Item[]>([]);
  const [status, setStatus] = useState<'loading' | 'ready' | 'failed'>('loading');
  const [text, setText] = useState('');
  const [group, setGroup] = useState('all');
  const [sort, setSort] = useState<SortMode>('newest');

  const settledText = useDebounce(text, 500);

  useEffect(() => {
    loadItems()
      .then((list) => {
        setItems(list);
        setStatus('ready');
      })
      .catch(() => setStatus('failed'));
  }, []);

  const groups = useMemo(() => [...new Set(items.map((it) => it.group))], [items]);

  const shown = useMemo(() => {
    const needle = settledText.trim().toLowerCase();
    const list = items.filter(
      (it) =>
        (group === 'all' || it.group === group) &&
        (needle === '' || it.name.toLowerCase().includes(needle))
    );
    if (sort === 'low') return [...list].sort((a, b) => a.price - b.price);
    if (sort === 'high') return [...list].sort((a, b) => b.price - a.price);
    return [...list].sort((a, b) => b.id - a.id);
  }, [items, group, settledText, sort]);

  if (status === 'loading') return <Notice text="Unpacking the new arrivals..." />;
  if (status === 'failed') return <Notice tone="error" text="The shop could not load. Please refresh the page." />;

  return (
    <main className="mx-auto max-w-6xl px-5 py-8">
      <section className="mb-8 rounded-xl bg-moss px-6 py-8 text-white">
        <h1 className="font-display text-3xl sm:text-4xl">Pre-loved looks, picked with care.</h1>
        <p className="mt-2 max-w-xl text-stone-200">
          Every piece at Thriftts is one of a kind. Find it before someone else does.
        </p>
      </section>

      <div className="mb-4 flex flex-col gap-3 md:flex-row">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Search skirts, jackets, tees..."
          className="flex-1 rounded-md border border-stone-400 bg-white px-4 py-2.5 focus:border-moss focus:outline-none"
        />
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as SortMode)}
          className="rounded-md border border-stone-400 bg-white px-3 py-2.5 focus:border-moss focus:outline-none"
        >
          <option value="newest">Newest first</option>
          <option value="low">Price: low to high</option>
          <option value="high">Price: high to low</option>
        </select>
      </div>

      <CategoryChips groups={groups} active={group} onPick={setGroup} />

      <p className="mb-5 mt-5 text-sm text-stone-600">
        Showing {shown.length} of {items.length} pieces
      </p>

      {shown.length === 0 ? (
        <Notice text="Nothing matches that search yet." />
      ) : (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {shown.map((it) => (
            <ItemCard key={it.id} item={it} />
          ))}
        </div>
      )}
    </main>
  );
}
