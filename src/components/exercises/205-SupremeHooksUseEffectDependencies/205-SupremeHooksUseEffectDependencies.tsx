import { useEffect, useState } from 'react';

const SupremeHooksUseEffectDependencies = () => {
  const [name, setName] = useState('Иван');
  const [savedName, setSavedName] = useState(() => {
    return localStorage.getItem('user-name') ?? '';
  });

  useEffect(() => {
    localStorage.setItem('user-name', name);
    setSavedName(name);
  }, [name]);

  return (
    <div>
      <input value={name} onChange={event => setName(event.target.value)} />
      <p>В localStorage сохранено: {savedName}</p>
      <button onClick={() => setSavedName(localStorage.getItem('user-name') ?? '')}>
        прочитать из localStorage
      </button>
    </div>
  );
};

export default SupremeHooksUseEffectDependencies;
