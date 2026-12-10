import { useState } from 'react';

const PrimeStatesCounter = () => {
  const [age, setAge] = useState(30);

  return (
    <div>
      <p>Возраст: {age}</p>
      <button onClick={() => setAge(age + 1)}>+</button>
      <button onClick={() => setAge(age - 1)}>-</button>
    </div>
  );
};

export default PrimeStatesCounter;
