import { useState } from 'react';
import { nanoid } from 'nanoid';
import uuid from 'react-uuid';

const PrimeIdGeneration = () => {
  const [nanoId] = useState(nanoid);
  const [uuidValue] = useState(uuid);

  return (
    <div>
      <p>nanoid: {nanoId}</p>
      <p>react-uuid: {uuidValue}</p>
    </div>
  );
};

export default PrimeIdGeneration;
