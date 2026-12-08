import { useState } from 'react';

const PrimeDataArrayAdding = () => {
  const [notes, setNotes] = useState<(number | string)[]>([1, 2, 3, 4, 5]);
  const [value, setValue] = useState('');

  function addNote() {
    setNotes([...notes, notes.length + 1]);
  }

  function addFromInput() {
    setNotes([...notes, value]);
    setValue('');
  }

  const result = notes.map((note, index) => {
    return <li key={index}>{note}</li>;
  });

  return (
    <div>
      <ul>{result}</ul>

      <button onClick={addNote}>добавить элемент</button>

      <div>
        <input
          value={value}
          onChange={event => setValue(event.target.value)}
        />
        <button onClick={addFromInput}>добавить из инпута</button>
      </div>
    </div>
  );
};

export default PrimeDataArrayAdding;