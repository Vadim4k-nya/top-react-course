import { useState } from 'react';
import { nanoid } from 'nanoid';
import uuid from 'react-uuid';

function idWithNanoid() {
  return nanoid();
}

function idWithUuid() {
  return uuid();
}

const PrimeIdFunction = () => {
  const [ids] = useState(() => ({
    nano: idWithNanoid(),
    uuid: idWithUuid(),
  }));

  return (
    <div>
      <p>id() через nanoid: {ids.nano}</p>
      <p>id() через react-uuid: {ids.uuid}</p>
    </div>
  );
};

export default PrimeIdFunction;
