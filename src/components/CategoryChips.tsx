interface Props {
  groups: string[];
  active: string;
  onPick: (group: string) => void;
}

export default function CategoryChips({ groups, active, onPick }: Props) {
  const all = ['all', ...groups];

  return (
    <div className="flex flex-wrap gap-2">
      {all.map((group) => (
        <button
          key={group}
          onClick={() => onPick(group)}
          className={
            'cursor-pointer rounded-full border px-4 py-1.5 text-sm capitalize transition ' +
            (group === active
              ? 'border-moss bg-moss text-white'
              : 'border-stone-400 bg-white text-stone-700 hover:border-moss')
          }
        >
          {group}
        </button>
      ))}
    </div>
  );
}
