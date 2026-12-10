import { useRef } from 'react';

const SupremeHooksUseRefDom = () => {
  const inputRef = useRef<HTMLInputElement>(null);

  function handleClick() {
    const input = inputRef.current;

    if (input) {
      input.focus();
      input.value = '';
    }
  }

  return (
    <div>
      <input ref={inputRef} defaultValue="какой-то текст" />
      <button onClick={handleClick}>фокус и очистка</button>
    </div>
  );
};

export default SupremeHooksUseRefDom;
