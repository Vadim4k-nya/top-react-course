import { useState } from 'react';
import type { ChangeEvent } from 'react';

const PrimeFormsInputOutput = () => {
  const [value, setValue] = useState('');

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    setValue(event.target.value);
  }

  return (
    <div>
      <input value={value} onChange={handleChange} />
      <p>Символов: {value.length}</p>
    </div>
  );
};

export default PrimeFormsInputOutput;