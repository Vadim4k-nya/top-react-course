import { useState } from 'react';
import type { ChangeEvent } from 'react';

type UserType = {
  id: string;
  name: string;
  surname: string;
  isEdit: boolean;
};

const initUsers: UserType[] = [
  { id: '1', name: 'user1', surname: 'surn1', isEdit: false },
  { id: '2', name: 'user2', surname: 'surn2', isEdit: false },
  { id: '3', name: 'user3', surname: 'surn3', isEdit: false },
];

type UserProps = {
  id: string;
  name: string;
  surname: string;
  isEdit: boolean;
  toggleMode: (id: string) => void;
  editUser: (
    id: string,
    field: 'name' | 'surname',
    event: ChangeEvent<HTMLInputElement>,
  ) => void;
};

function User({
  id,
  name,
  surname,
  isEdit,
  toggleMode,
  editUser,
}: UserProps) {
  return (
    <p>
      name:{' '}
      {isEdit ? (
        <input value={name} onChange={event => editUser(id, 'name', event)} />
      ) : (
        <span>{name}</span>
      )}{' '}
      surname:{' '}
      {isEdit ? (
        <input
          value={surname}
          onChange={event => editUser(id, 'surname', event)}
        />
      ) : (
        <span>{surname}</span>
      )}{' '}
      <button onClick={() => toggleMode(id)}>{isEdit ? 'save' : 'edit'}</button>
    </p>
  );
}

const PrimeComponentsEditingParentState = () => {
  const [users, setUsers] = useState(initUsers);

  function toggleMode(id: string) {
    setUsers(
      users.map(user =>
        user.id === id ? { ...user, isEdit: !user.isEdit } : user,
      ),
    );
  }

  function editUser(
    id: string,
    field: 'name' | 'surname',
    event: ChangeEvent<HTMLInputElement>,
  ) {
    const value = event.target.value;

    setUsers(
      users.map(user => (user.id === id ? { ...user, [field]: value } : user)),
    );
  }

  const items = users.map(user => {
    return (
      <User
        key={user.id}
        id={user.id}
        name={user.name}
        surname={user.surname}
        isEdit={user.isEdit}
        toggleMode={toggleMode}
        editUser={editUser}
      />
    );
  });

  return <div>{items}</div>;
};

export default PrimeComponentsEditingParentState;
