import { useState } from 'react';

const ageGroups: Record<string, string> = {
  '0-12': 'от 0 до 12 лет',
  '13-17': 'от 13 до 17 лет',
  '18-25': 'от 18 до 25 лет',
  '25+': 'старше 25 лет',
};

const PrimeFormsSelectValue = () => {
  const [value, setValue] = useState('');

  return (
    <div>
      <select value={value} onChange={event => setValue(event.target.value)}>
        <option value="0-12">от 0 до 12 лет</option>
        <option value="13-17">от 13 до 17 лет</option>
        <option value="18-25">от 18 до 25 лет</option>
        <option value="25+">старше 25 лет</option>
      </select>
      <p>ваш выбор: {ageGroups[value]}</p>
    </div>
  );
};

export default PrimeFormsSelectValue;