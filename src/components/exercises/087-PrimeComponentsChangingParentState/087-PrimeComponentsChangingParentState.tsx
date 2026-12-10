import { useState } from 'react';

type UserType = {
  id: string;
  name: string;
  surname: string;
  banned: boolean;
};

const initUsers: UserType[] = [
  { id: '1', name: 'user1', surname: 'surn1', banned: false },
  { id: '2', name: 'user2', surname: 'surn2', banned: false },
  { id: '3', name: 'user3', surname: 'surn3', banned: false },
];

type UserProps = {
  id: string;
  name: string;
  surname: string;
  banned: boolean;
  banUser: (id: string) => void;
};

function User({ id, name, surname, banned, banUser }: UserProps) {
  return (
    <p>
      {name} {surname} — {banned ? 'забанен' : 'не забанен'}{' '}
      <button onClick={() => banUser(id)}>забанить</button>
    </p>
  );
}

const PrimeComponentsChangingParentState = () => {
  const [users, setUsers] = useState(initUsers);

  function banUser(id: string) {
    setUsers(
      users.map(user => (user.id === id ? { ...user, banned: true } : user)),
    );
  }

  const items = users.map(user => {
    return (
      <User
        key={user.id}
        id={user.id}
        name={user.name}
        surname={user.surname}
        banned={user.banned}
        banUser={banUser}
      />
    );
  });

  return <div>{items}</div>;
};

export default PrimeComponentsChangingParentState;
