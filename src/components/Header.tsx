import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Header() {
  const { count } = useCart();

  return (
    <header className="sticky top-0 z-20 border-b border-stone-300 bg-paper/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link to="/" className="font-display text-3xl italic tracking-tight text-moss">
          thriftts
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium">
          <NavLink to="/" end className="hover:text-clay">
            Shop
          </NavLink>
          <NavLink
            to="/cart"
            className="flex items-center gap-2 rounded-md border border-moss px-3 py-1.5 text-moss hover:bg-moss hover:text-white"
          >
            My Bag
            <span className="min-w-6 rounded-full bg-clay px-1.5 text-center text-xs font-bold text-white">
              {count}
            </span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
