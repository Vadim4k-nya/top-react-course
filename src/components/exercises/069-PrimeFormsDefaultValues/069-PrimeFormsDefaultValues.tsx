import { useState } from 'react';

const PrimeFormsDefaultValues = () => {
  const [value] = useState('текст по умолчанию');
  const [checked] = useState(true);

  return (
    <div>
      <input defaultValue={value} />
      <p>Значение в стейте: {value}</p>

      <label>
        <input type="checkbox" defaultChecked={checked} />
        отмечен по умолчанию: {String(checked)}
      </label>
    </div>
  );
};

export default PrimeFormsDefaultValues;