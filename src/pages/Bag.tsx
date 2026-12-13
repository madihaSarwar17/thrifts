import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../lib/shop';

const DELIVERY_FEE = 250;
const FREE_DELIVERY_OVER = 5000;

export default function Bag() {
  const { lines, subtotal, dispatch } = useCart();

  if (lines.length === 0) {
    return (
      <main className="mx-auto max-w-xl px-5 py-24 text-center">
        <h1 className="font-display text-3xl">Your bag is empty</h1>
        <p className="mt-2 text-stone-600">Good finds go fast, so have a look around.</p>
        <Link to="/" className="mt-6 inline-block rounded-md bg-moss px-6 py-2.5 text-white hover:bg-clay">
          Go to the shop
        </Link>
      </main>
    );
  }

  const delivery = subtotal >= FREE_DELIVERY_OVER ? 0 : DELIVERY_FEE;
  const total = subtotal + delivery;

  return (
    <main className="mx-auto grid max-w-5xl gap-8 px-5 py-8 lg:grid-cols-[1fr_20rem]">
      <section>
        <h1 className="mb-5 font-display text-3xl">My Bag</h1>
        <ul className="divide-y divide-stone-300 rounded-lg border border-stone-300 bg-white">
          {lines.map((line) => (
            <li key={line.id} className="flex items-center gap-4 p-4">
              <img src={line.photo} alt={line.name} className="h-24 w-20 rounded object-cover" />
              <div className="flex-1">
                <Link to={`/product/${line.id}`} className="font-display text-lg hover:text-clay">
                  {line.name}
                </Link>
                <p className="text-sm text-stone-600">{formatPrice(line.price)} each</p>
                <div className="mt-2 flex items-center gap-2 text-sm">
                  <button
                    onClick={() => dispatch({ type: 'bag/setQty', id: line.id, qty: line.qty - 1 })}
                    className="h-7 w-7 cursor-pointer rounded border border-stone-400 hover:bg-stone-100"
                  >
                    &minus;
                  </button>
                  <span className="w-5 text-center font-semibold">{line.qty}</span>
                  <button
                    disabled={line.qty >= line.stock}
                    onClick={() => dispatch({ type: 'bag/setQty', id: line.id, qty: line.qty + 1 })}
                    className="h-7 w-7 cursor-pointer rounded border border-stone-400 hover:bg-stone-100 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    +
                  </button>
                  <button
                    onClick={() => dispatch({ type: 'bag/remove', id: line.id })}
                    className="ml-3 cursor-pointer text-red-700 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              </div>
              <p className="font-semibold">{formatPrice(line.price * line.qty)}</p>
            </li>
          ))}
        </ul>
        <button
          onClick={() => dispatch({ type: 'bag/clear' })}
          className="mt-3 cursor-pointer text-sm text-stone-600 hover:text-red-700 hover:underline"
        >
          Empty the bag
        </button>
      </section>

      <aside className="h-fit rounded-lg border border-stone-300 bg-white p-5">
        <h2 className="font-display text-xl">Order summary</h2>
        <dl className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between">
            <dt>Subtotal</dt>
            <dd>{formatPrice(subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt>Delivery</dt>
            <dd>{delivery === 0 ? 'Free' : formatPrice(delivery)}</dd>
          </div>
          <div className="flex justify-between border-t border-stone-300 pt-3 text-base font-semibold">
            <dt>Total</dt>
            <dd>{formatPrice(total)}</dd>
          </div>
        </dl>
        <p className="mt-3 text-xs text-stone-500">
          Free delivery on orders of {formatPrice(FREE_DELIVERY_OVER)} or more.
        </p>
      </aside>
    </main>
  );
}
