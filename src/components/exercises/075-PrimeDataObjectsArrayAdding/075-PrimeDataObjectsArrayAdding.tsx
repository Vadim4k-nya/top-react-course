import { useState } from 'react';

const initNotes = [
  {
    id: 'GYi9G_uC4gBF1e2SixDvu',
    prop1: 'value11',
    prop2: 'value12',
    prop3: 'value13',
  },
  {
    id: 'IWSpfBPSV3SXgRF87uO74',
    prop1: 'value21',
    prop2: 'value22',
    prop3: 'value23',
  },
  {
    id: 'JAmjRlfQT8rLTm5tG2m1L',
    prop1: 'value31',
    prop2: 'value32',
    prop3: 'value33',
  },
];

function makeId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

const PrimeDataObjectsArrayAdding = () => {
  const [notes, setNotes] = useState(initNotes);
  const [prop1, setProp1] = useState('');
  const [prop2, setProp2] = useState('');
  const [prop3, setProp3] = useState('');

  function addNote() {
    const number = notes.length + 1;

    setNotes([
      ...notes,
      {
        id: makeId(),
        prop1: `value${number}1`,
        prop2: `value${number}2`,
        prop3: `value${number}3`,
      },
    ]);
  }

  function addFromInputs() {
    setNotes([...notes, { id: makeId(), prop1, prop2, prop3 }]);
    setProp1('');
    setProp2('');
    setProp3('');
  }

  const result = notes.map(note => {
    return (
      <li key={note.id}>
        <span>{note.prop1}</span> <span>{note.prop2}</span>{' '}
        <span>{note.prop3}</span>
      </li>
    );
  });

  return (
    <div>
      <ul>{result}</ul>

      <button onClick={addNote}>добавить элемент</button>

      <div>
        <input value={prop1} onChange={event => setProp1(event.target.value)} />
        <input value={prop2} onChange={event => setProp2(event.target.value)} />
        <input value={prop3} onChange={event => setProp3(event.target.value)} />
        <button onClick={addFromInputs}>добавить из инпутов</button>
      </div>
    </div>
  );
};

export default PrimeDataObjectsArrayAdding;