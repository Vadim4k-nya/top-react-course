import { useState } from 'react';
import type { ChangeEvent } from 'react';

type UserType = {
  id: string;
  name: string;
  surname: string;
  age: number;
};

const initUsers: UserType[] = [
  { id: '1', name: 'user1', surname: 'surn1', age: 30 },
  { id: '2', name: 'user2', surname: 'surn2', age: 31 },
  { id: '3', name: 'user3', surname: 'surn3', age: 32 },
];

type ChangeField = (
  id: string,
  field: 'name' | 'surname' | 'age',
  event: ChangeEvent<HTMLInputElement>,
) => void;

type UserFieldProps = {
  id: string;
  text: string;
  type: 'name' | 'surname' | 'age';
  changeField: ChangeField;
};

function UserField({ id, text, type, changeField }: UserFieldProps) {
  const [isEdit, setIsEdit] = useState(false);

  return (
    <td>
      {isEdit ? (
        <input
          value={text}
          onChange={event => changeField(id, type, event)}
          onBlur={() => setIsEdit(false)}
        />
      ) : (
        <span onClick={() => setIsEdit(true)}>{text}</span>
      )}
    </td>
  );
}

type UserProps = {
  id: string;
  name: string;
  surname: string;
  age: number;
  changeField: ChangeField;
};

function User({ id, name, surname, age, changeField }: UserProps) {
  return (
    <tr>
      <UserField
        id={id}
        text={name}
        type="name"
        changeField={changeField}
      />
      <UserField
        id={id}
        text={surname}
        type="surname"
        changeField={changeField}
      />
      <UserField
        id={id}
        text={String(age)}
        type="age"
        changeField={changeField}
      />
    </tr>
  );
}

const PrimeComponentsModesViaStates = () => {
  const [users, setUsers] = useState(initUsers);

  function changeField(
    id: string,
    field: 'name' | 'surname' | 'age',
    event: ChangeEvent<HTMLInputElement>,
  ) {
    const value = event.target.value;

    setUsers(
      users.map(user =>
        user.id === id
          ? { ...user, [field]: field === 'age' ? Number(value) : value }
          : user,
      ),
    );
  }

  const rows = users.map(user => {
    return (
      <User
        key={user.id}
        id={user.id}
        name={user.name}
        surname={user.surname}
        age={user.age}
        changeField={changeField}
      />
    );
  });

  return (
    <div>
      <p>Нажмите на ячейку, чтобы отредактировать её.</p>
      <table>
        <thead>
          <tr>
            <th>Имя</th>
            <th>Фамилия</th>
            <th>Возраст</th>
          </tr>
        </thead>
        <tbody>{rows}</tbody>
      </table>
    </div>
  );
};

export default PrimeComponentsModesViaStates;
