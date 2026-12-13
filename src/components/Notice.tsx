// A simple centred message used for loading and error states.
export default function Notice({ text, tone = 'info' }: { text: string; tone?: 'info' | 'error' }) {
  return (
    <p className={'py-24 text-center text-lg ' + (tone === 'error' ? 'text-red-700' : 'text-stone-600')}>
      {text}
    </p>
  );
}
