import { useState } from 'react';

const initNotes = [
  { id: '1', name: 'name1', desc: 'long description 1', show: false },
  { id: '2', name: 'name2', desc: 'long description 2', show: false },
  { id: '3', name: 'name3', desc: 'long description 3', show: false },
];

const PrimeDataShowing = () => {
  const [notes, setNotes] = useState(initNotes);

  function toggle(id: string) {
    setNotes(
      notes.map(note => (note.id === id ? { ...note, show: !note.show } : note))
    );
  }

  const result = notes.map(note => {
    return (
      <p key={note.id}>
        {note.name}
        {note.show && <i>, {note.desc}</i>}
        <button onClick={() => toggle(note.id)}>
          {note.show ? 'скрыть' : 'показать'}
        </button>
      </p>
    );
  });

  return <div>{result}</div>;
};

export default PrimeDataShowing;