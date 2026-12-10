import { useState } from 'react';

const PrimeFormsInputIntro = () => {
  const [value1, setValue1] = useState('');
  const [value2, setValue2] = useState('');

  return (
    <div>
      <input value={value1} onChange={event => setValue1(event.target.value)} />
      <p>Текст первого инпута: {value1}</p>
      <input value={value2} onChange={event => setValue2(event.target.value)} />
      <p>Текст второго инпута: {value2}</p>
    </div>
  );
};

export default PrimeFormsInputIntro;
