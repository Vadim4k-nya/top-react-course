import { useState } from 'react';

const PrimeStatesUsing = () => {
  const [name] = useState('Иван');
  const [surname] = useState('Иванов');
  const [age] = useState(30);

  return (
    <div>
      <p>Имя: {name}</p>
      <p>Фамилия: {surname}</p>
      <p>Возраст: {age}</p>
    </div>
  );
};

export default PrimeStatesUsing;
