import { useState } from 'react';

const PrimeFormsCheckboxIntro = () => {
  const [checked, setChecked] = useState(false);
  const [message, setMessage] = useState('');

  const [html, setHtml] = useState(false);
  const [css, setCss] = useState(false);
  const [js, setJs] = useState(false);

  function showMessage() {
    setMessage(checked ? 'Привет, пользователь!' : 'Прощай, пользователь!');
  }

  return (
    <div>
      <h3>Приветствие</h3>
      <label>
        <input
          type="checkbox"
          checked={checked}
          onChange={() => setChecked(!checked)}
        />
        отмечен
      </label>
      <button onClick={showMessage}>показать</button>
      <p>{message}</p>

      <h3>Языки</h3>
      <label>
        <input
          type="checkbox"
          checked={html}
          onChange={() => setHtml(!html)}
        />
        html
      </label>
      <label>
        <input type="checkbox" checked={css} onChange={() => setCss(!css)} />
        css
      </label>
      <label>
        <input type="checkbox" checked={js} onChange={() => setJs(!js)} />
        js
      </label>
      <p>html: {html ? 'знаю' : 'не знаю'}</p>
      <p>css: {css ? 'знаю' : 'не знаю'}</p>
      <p>js: {js ? 'знаю' : 'не знаю'}</p>
    </div>
  );
};

export default PrimeFormsCheckboxIntro;
