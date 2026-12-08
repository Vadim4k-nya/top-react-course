import { useState } from 'react';

const cities = ['Москва', 'Санкт-Петербург', 'Казань', 'Новосибирск'];

const PrimeFormsSelectArray = () => {
  const [value, setValue] = useState('');

  const options = cities.map((city, index) => {
    return <option key={index}>{city}</option>;
  });

  return (
    <div>
      <select value={value} onChange={event => setValue(event.target.value)}>
        {options}
      </select>
      <p>ваш выбор: {value}</p>
    </div>
  );
};

export default PrimeFormsSelectArray;