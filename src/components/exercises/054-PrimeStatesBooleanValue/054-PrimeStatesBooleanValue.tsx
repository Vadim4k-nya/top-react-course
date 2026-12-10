import { useState } from 'react';

const PrimeStatesBooleanValue = () => {
  const [isBanned, setIsBanned] = useState(false);

  return (
    <div>
      <p>Пользователь: {isBanned ? 'забанен' : 'не забанен'}</p>
      {isBanned ? (
        <button onClick={() => setIsBanned(false)}>разбанить</button>
      ) : (
        <button onClick={() => setIsBanned(true)}>забанить</button>
      )}
    </div>
  );
};

export default PrimeStatesBooleanValue;
