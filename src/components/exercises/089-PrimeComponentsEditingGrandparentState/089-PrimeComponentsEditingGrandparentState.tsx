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

type UserFieldProps = {
  id: string;
  text: string;
  type: 'name' | 'surname';
  isEdit: boolean;
  editUser: (
    id: string,
    field: 'name' | 'surname',
    event: ChangeEvent<HTMLInputElement>,
  ) => void;
};

function UserField({ id, text, type, isEdit, editUser }: UserFieldProps) {
  return isEdit ? (
    <input value={text} onChange={event => editUser(id, type, event)} />
  ) : (
    <span>{text}</span>
  );
}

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
      <UserField
        id={id}
        text={name}
        type="name"
        isEdit={isEdit}
        editUser={editUser}
      />{' '}
      surname:{' '}
      <UserField
        id={id}
        text={surname}
        type="surname"
        isEdit={isEdit}
        editUser={editUser}
      />{' '}
      <button onClick={() => toggleMode(id)}>{isEdit ? 'save' : 'edit'}</button>
    </p>
  );
}

const PrimeComponentsEditingGrandparentState = () => {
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

export default PrimeComponentsEditingGrandparentState;
