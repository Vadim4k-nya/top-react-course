import { memo, useState } from 'react';

const Text = memo(function Text() {
  console.log('text render');

  return <p>long text</p>;
});

const SupremeHooksApiMemo = () => {
  const [name, setName] = useState('');

  return (
    <div>
      <input value={name} onChange={event => setName(event.target.value)} />
      <Text />
      <p>
        Компонент <code>Text</code> обёрнут в <code>memo</code> и не
        перерисовывается при вводе в инпут.
      </p>
    </div>
  );
};

export default SupremeHooksApiMemo;
