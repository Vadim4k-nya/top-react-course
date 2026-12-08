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

const PrimeDataObjectsArrayOperations = () => {
  const [notes, setNotes] = useState(initNotes);
  const [prop1, setProp1] = useState('');
  const [prop2, setProp2] = useState('');
  const [prop3, setProp3] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  function remove(id: string) {
    setNotes(notes.filter(note => note.id !== id));

    if (selectedId === id) setSelectedId(null);
  }

  function loadToInputs(id: string) {
    const note = notes.find(item => item.id === id);
    if (!note) return;

    setProp1(note.prop1);
    setProp2(note.prop2);
    setProp3(note.prop3);
    setSelectedId(id);
  }

  function saveFromInputs() {
    if (selectedId === null) return;

    setNotes(
      notes.map(note =>
        note.id === selectedId ? { ...note, prop1, prop2, prop3 } : note
      )
    );
  }

  const result = notes.map(note => {
    return (
      <li key={note.id}>
        <span>{note.prop1}</span> <span>{note.prop2}</span>{' '}
        <span>{note.prop3}</span>

        <button onClick={() => loadToInputs(note.id)}>в инпуты</button>
        <button onClick={() => remove(note.id)}>удалить</button>
      </li>
    );
  });

  return (
    <div>
      <ul>{result}</ul>

      <div>
        <input value={prop1} onChange={event => setProp1(event.target.value)} />
        <input value={prop2} onChange={event => setProp2(event.target.value)} />
        <input value={prop3} onChange={event => setProp3(event.target.value)} />
        <button onClick={saveFromInputs}>сохранить в li</button>
      </div>
    </div>
  );
};

export default PrimeDataObjectsArrayOperations;