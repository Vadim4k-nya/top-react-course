import { useState } from 'react';

const translitMap: Record<string, string> = {
  а: 'a',
  б: 'b',
  в: 'v',
  г: 'g',
  д: 'd',
  е: 'e',
  ё: 'yo',
  ж: 'zh',
  з: 'z',
  и: 'i',
  й: 'y',
  к: 'k',
  л: 'l',
  м: 'm',
  н: 'n',
  о: 'o',
  п: 'p',
  р: 'r',
  с: 's',
  т: 't',
  у: 'u',
  ф: 'f',
  х: 'kh',
  ц: 'ts',
  ч: 'ch',
  ш: 'sh',
  щ: 'shch',
  ъ: '',
  ы: 'y',
  ь: '',
  э: 'e',
  ю: 'yu',
  я: 'ya',
};

function translit(text: string) {
  return text
    .split('')
    .map(char => {
      const lower = char.toLowerCase();
      const translated = translitMap[lower];

      if (translated === undefined) return char;
      if (char === lower) return translated;
      return translated.charAt(0).toUpperCase() + translated.slice(1);
    })
    .join('');
}

function sumOfLines(text: string) {
  return text
    .split('\n')
    .filter(line => line.trim() !== '')
    .map(line => Number(line))
    .filter(number => !Number.isNaN(number))
    .reduce((acc, number) => acc + number, 0);
}

const PrimeFormsTextarea = () => {
  const [text, setText] = useState('');
  const [numbers, setNumbers] = useState('');

  return (
    <div>
      <div>
        <h3>Транслит</h3>
        <textarea value={text} onChange={event => setText(event.target.value)} />
        <p>{translit(text)}</p>
      </div>

      <div>
        <h3>Сумма чисел по строкам</h3>
        <textarea
          value={numbers}
          onChange={event => setNumbers(event.target.value)}
        />
        <p>Сумма: {sumOfLines(numbers)}</p>
      </div>
    </div>
  );
};

export default PrimeFormsTextarea;