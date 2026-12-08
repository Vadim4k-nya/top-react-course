import { useState } from 'react';

const PrimeFormsSelectIntro = () => {
  const [value, setValue] = useState('');

  return (
    <div>
      <select value={value} onChange={event => setValue(event.target.value)}>
        <option>Москва</option>
        <option>Санкт-Петербург</option>
        <option>Казань</option>
        <option>Новосибирск</option>
      </select>
      <p>ваш выбор: {value}</p>
    </div>
  );
};

export default PrimeFormsSelectIntro;