import { useState } from 'react';

function todayISO() {
  const date = new Date();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${date.getFullYear()}-${month}-${day}`;
}

function daysBetween(date1: string, date2: string) {
  const first = new Date(date1).getTime();
  const second = new Date(date2).getTime();

  return Math.round(Math.abs(second - first) / (1000 * 60 * 60 * 24));
}

function sumOfDigits(number: string) {
  return String(number)
    .replace(/\D/g, '')
    .split('')
    .reduce((acc, digit) => acc + Number(digit), 0);
}

function productOfDivisors(number: string) {
  const n = Math.abs(parseInt(number, 10));
  if (!n) return 0;

  let product = 1;
  for (let i = 1; i <= n; i++) {
    if (n % i === 0) product *= i;
  }

  return product;
}

const PrimeFormsData = () => {
  const [value1, setValue1] = useState('');
  const [value2, setValue2] = useState('');
  const [result, setResult] = useState(0);

  const [date1, setDate1] = useState(todayISO());
  const [date2, setDate2] = useState(todayISO());
  const [dateResult, setDateResult] = useState(0);

  const [digitsNumber, setDigitsNumber] = useState('');
  const [digitsResult, setDigitsResult] = useState(0);

  const [divisorsNumber, setDivisorsNumber] = useState('');
  const [divisorsResult, setDivisorsResult] = useState(0);

  return (
    <div>
      <div>
        <h3>Сумма и произведение</h3>
        <input value={value1} onChange={event => setValue1(event.target.value)} />
        <input value={value2} onChange={event => setValue2(event.target.value)} />
        <button onClick={() => setResult(Number(value1) + Number(value2))}>
          сумма
        </button>
        <button onClick={() => setResult(Number(value1) * Number(value2))}>
          произведение
        </button>
        <p>Результат: {result}</p>
      </div>

      <div>
        <h3>Разница между датами</h3>
        <input
          type="date"
          value={date1}
          onChange={event => setDate1(event.target.value)}
        />
        <input
          type="date"
          value={date2}
          onChange={event => setDate2(event.target.value)}
        />
        <button onClick={() => setDateResult(daysBetween(date1, date2))}>
          посчитать
        </button>
        <p>Разница: {dateResult} дней</p>
      </div>

      <div>
        <h3>Сумма цифр числа</h3>
        <input
          value={digitsNumber}
          onChange={event => setDigitsNumber(event.target.value)}
          onBlur={() => setDigitsResult(sumOfDigits(digitsNumber))}
        />
        <p>Сумма цифр: {digitsResult}</p>
      </div>

      <div>
        <h3>Произведение делителей</h3>
        <input
          value={divisorsNumber}
          onChange={event => setDivisorsNumber(event.target.value)}
          onBlur={() => setDivisorsResult(productOfDivisors(divisorsNumber))}
        />
        <p>Произведение делителей: {divisorsResult}</p>
      </div>
    </div>
  );
};

export default PrimeFormsData;