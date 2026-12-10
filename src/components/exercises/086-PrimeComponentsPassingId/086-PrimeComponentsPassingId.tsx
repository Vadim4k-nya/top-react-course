import { useState } from 'react';

const initUsers = [
  { id: '1', name: 'user1', surname: 'surn1', age: 30 },
  { id: '2', name: 'user2', surname: 'surn2', age: 31 },
  { id: '3', name: 'user3', surname: 'surn3', age: 32 },
];

type UserProps = {
  id: string;
  name: string;
  surname: string;
  age: number;
};

function User({ id, name, surname, age }: UserProps) {
  return (
    <p>
      id: {id}, {name} {surname}, {age}
    </p>
  );
}

const PrimeComponentsPassingId = () => {
  const [users] = useState(initUsers);

  const items = users.map(user => {
    return (
      <User
        key={user.id}
        id={user.id}
        name={user.name}
        surname={user.surname}
        age={user.age}
      />
    );
  });

  return <div>{items}</div>;
};

export default PrimeComponentsPassingId;
