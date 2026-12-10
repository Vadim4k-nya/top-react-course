import { useState } from 'react';

const PrimeFormsCheckboxConditionalRendering = () => {
  const [isAdult, setIsAdult] = useState(false);
  const [visible, setVisible] = useState(true);

  let content;

  if (isAdult) {
    content = (
      <div>
        <h2>Ура, вам уже есть 18</h2>
        <p>здесь расположен контент только для взрослых</p>
      </div>
    );
  } else {
    content = (
      <div>
        <p>увы, вам еще нет 18 лет:(</p>
      </div>
    );
  }

  return (
    <div>
      <label>
        <input
          type="checkbox"
          checked={isAdult}
          onChange={() => setIsAdult(!isAdult)}
        />
        мне уже есть 18
      </label>
      {content}

      <h3>Скрытие абзаца</h3>
      <label>
        <input
          type="checkbox"
          checked={visible}
          onChange={() => setVisible(!visible)}
        />
        показать абзац
      </label>
      {visible && <p>Этот абзац можно спрятать.</p>}
    </div>
  );
};

export default PrimeFormsCheckboxConditionalRendering;
