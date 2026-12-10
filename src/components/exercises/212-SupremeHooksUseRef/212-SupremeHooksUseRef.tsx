import { useRef, useState } from 'react';

function StateVersion() {
  const [text, setText] = useState('text');

  return (
    <div>
      <h3>Через стейт</h3>
      <p>{text}</p>
      <button onClick={() => setText(text + '!')}>добавить «!»</button>
    </div>
  );
}

function RefVersion() {
  const text = useRef('text');

  function handleClick() {
    text.current = text.current + '!';
    console.log('ref text:', text.current);
  }

  return (
    <div>
      <h3>Через реф</h3>
      <p>{text.current}</p>
      <button onClick={handleClick}>добавить «!»</button>
      <p>Текст в абзаце не меняется, но значение в консоли растёт.</p>
    </div>
  );
}

const SupremeHooksUseRef = () => {
  return (
    <div>
      <StateVersion />
      <RefVersion />
    </div>
  );
};

export default SupremeHooksUseRef;
