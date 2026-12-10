import { useState } from 'react';

const PrimeStatesReactivity = () => {
  const [name, setName] = useState('Иван');
  const [surname, setSurname] = useState('Иванов');

  return (
    <div>
      <p>
        {name} {surname}
      </p>
      <button onClick={() => setName('Пётр')}>изменить имя</button>
      <button onClick={() => setSurname('Петров')}>изменить фамилию</button>
    </div>
  );
};

export default PrimeStatesReactivity;
