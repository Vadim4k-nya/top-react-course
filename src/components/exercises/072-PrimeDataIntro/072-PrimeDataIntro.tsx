const answers = [
  {
    title: 'Добавление элемента в массив',
    text: 'Создаём копию массива и добавляем элемент в конец, не меняя исходный массив.',
    code: 'setNotes([...notes, newItem]);',
  },
  {
    title: 'Изменение элемента массива',
    text: 'Проходим по массиву и заменяем элемент с нужным индексом на новый.',
    code: 'setNotes(notes.map((n, i) => (i === index ? newValue : n)));',
  },
  {
    title: 'Удаление элемента из массива',
    text: 'Оставляем все элементы, кроме того, который нужно удалить.',
    code: 'setNotes(notes.filter((n, i) => i !== index));',
  },
  {
    title: 'Добавление элемента в массив объектов',
    text: 'Так же создаём копию массива и добавляем новый объект.',
    code: 'setNotes([...notes, newObject]);',
  },
  {
    title: 'Изменение элемента массива объектов',
    text: 'Находим объект по id и возвращаем его копию с изменёнными свойствами.',
    code: 'setNotes(notes.map(n => (n.id === id ? { ...n, prop: value } : n)));',
  },
  {
    title: 'Удаление элемента из массива объектов',
    text: 'Оставляем все объекты, кроме того, у которого совпал id.',
    code: 'setNotes(notes.filter(n => n.id !== id));',
  },
];

const PrimeDataIntro = () => {
  return (
    <div>
      <h3>Иммутабельные операции с данными</h3>
      {answers.map(answer => (
        <div key={answer.title}>
          <p>
            <b>{answer.title}.</b> {answer.text}
          </p>
          <code>{answer.code}</code>
        </div>
      ))}
    </div>
  );
};

export default PrimeDataIntro;