import { useState } from 'react';
import { nanoid } from 'nanoid';

function id() {
  return nanoid();
}

const PrimeIdFunctionUsing = () => {
  const [users] = useState(() => [
    { id: id(), name: 'user1', age: 30 },
    { id: id(), name: 'user2', age: 31 },
    { id: id(), name: 'user3', age: 32 },
  ]);

  const items = users.map(user => {
    return (
      <li key={user.id}>
        {user.name}, {user.age} лет
      </li>
    );
  });

  return <ul>{items}</ul>;
};

export default PrimeIdFunctionUsing;
