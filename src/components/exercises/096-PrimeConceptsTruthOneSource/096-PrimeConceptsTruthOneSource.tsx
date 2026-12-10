import { useState } from 'react';

function TemperatureConverter() {
  const [celsius, setCelsius] = useState(0);

  const fahrenheit = (celsius * 9) / 5 + 32;

  return (
    <div>
      <h3>Температура</h3>
      <p>
        Цельсий:{' '}
        <input
          type="number"
          value={celsius}
          onChange={event => setCelsius(Number(event.target.value))}
        />
      </p>
      <p>
        Фаренгейт:{' '}
        <input
          type="number"
          value={Math.round(fahrenheit * 10) / 10}
          onChange={event =>
            setCelsius(((Number(event.target.value) - 32) * 5) / 9)
          }
        />
      </p>
    </div>
  );
}

function SumCalculator() {
  const [nums, setNums] = useState([1, 2, 3]);
  const [value, setValue] = useState('');

  const sum = nums.reduce((acc, num) => acc + num, 0);

  function addNum() {
    if (value === '') {
      return;
    }

    const num = Number(value);

    if (!Number.isNaN(num)) {
      setNums([...nums, num]);
      setValue('');
    }
  }

  return (
    <div>
      <h3>Сумма массива</h3>
      <p>Числа: {nums.join(', ')}</p>
      <p>Сумма: {sum}</p>
      <input value={value} onChange={event => setValue(event.target.value)} />
      <button onClick={addNum}>добавить</button>
    </div>
  );
}

function NotesEditor() {
  const [notes, setNotes] = useState(['заметка 1', 'заметка 2', 'заметка 3']);
  const [editNum, setEditNum] = useState<number | null>(null);

  const value = editNum === null ? '' : (notes[editNum] ?? '');

  function startEdit(index: number) {
    setEditNum(index);
  }

  function changeItem(newValue: string) {
    if (editNum === null) {
      return;
    }

    setNotes(
      notes.map((note, index) => (index === editNum ? newValue : note)),
    );
  }

  return (
    <div>
      <h3>Редактор заметок</h3>
      {notes.map((note, index) => (
        <p key={index} onClick={() => startEdit(index)}>
          {note}
        </p>
      ))}
      <input
        value={value}
        onChange={event => changeItem(event.target.value)}
        placeholder="выберите заметку"
      />
    </div>
  );
}

const PrimeConceptsTruthOneSource = () => {
  return (
    <div>
      <TemperatureConverter />
      <SumCalculator />
      <NotesEditor />
    </div>
  );
};

export default PrimeConceptsTruthOneSource;
