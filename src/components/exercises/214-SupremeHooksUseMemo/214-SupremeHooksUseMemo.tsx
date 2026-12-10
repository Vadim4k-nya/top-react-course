import { useMemo, useState } from 'react';

function slowTriple(num: number) {
  const start = performance.now();

  while (performance.now() - start < 300) {
    // имитация долгих вычислений
  }

  return num * 3;
}

const SupremeHooksUseMemo = () => {
  const [text, setText] = useState('react');
  const [num, setNum] = useState(0);

  const result = useMemo(() => slowTriple(num), [num]);

  return (
    <div>
      <p onClick={() => setText(text + '!')}>{text}</p>
      <p onClick={() => setNum(num + 1)}>num: {num}, triple: {result}</p>
      <p>
        Клик по первому абзацу не пересчитывает <code>triple</code> благодаря{' '}
        <code>useMemo</code>.
      </p>
    </div>
  );
};

export default SupremeHooksUseMemo;
