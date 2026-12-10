import { useState } from 'react';
import type { ChangeEvent } from 'react';

type TempInpProps = {
  temp: number;
  changeTemp: (event: ChangeEvent<HTMLInputElement>) => void;
};

function TempInp({ temp, changeTemp }: TempInpProps) {
  return (
    <p>
      Температура:{' '}
      <input type="number" value={temp} onChange={changeTemp} />
    </p>
  );
}

function Verdict({ temp }: { temp: number }) {
  let verdict;

  if (temp <= 0) {
    verdict = 'вода твёрдая';
  } else if (temp >= 100) {
    verdict = 'вода газообразная';
  } else {
    verdict = 'вода жидкая';
  }

  return (
    <p>
      {temp}°C — {verdict}
    </p>
  );
}

function Calculator() {
  const [temp, setTemp] = useState(20);

  function changeTemp(event: ChangeEvent<HTMLInputElement>) {
    setTemp(Number(event.target.value));
  }

  return (
    <div>
      <h3>Калькулятор температуры</h3>
      <Verdict temp={temp} />
      <TempInp temp={temp} changeTemp={changeTemp} />
    </div>
  );
}

type CounterDisplayProps = {
  count: number;
};

function CounterDisplay({ count }: CounterDisplayProps) {
  return <p>Значение счётчика: {count}</p>;
}

type CounterButtonsProps = {
  onChange: (delta: number) => void;
};

function CounterButtons({ onChange }: CounterButtonsProps) {
  return (
    <div>
      <button onClick={() => onChange(1)}>+1</button>
      <button onClick={() => onChange(-1)}>-1</button>
    </div>
  );
}

function Counter() {
  const [count, setCount] = useState(0);

  function change(delta: number) {
    setCount(count + delta);
  }

  return (
    <div>
      <h3>Задача 1: общий счётчик</h3>
      <CounterDisplay count={count} />
      <CounterButtons onChange={change} />
    </div>
  );
}

function NameInput({ name, changeName }: { name: string; changeName: (value: string) => void }) {
  return (
    <p>
      Имя:{' '}
      <input value={name} onChange={event => changeName(event.target.value)} />
    </p>
  );
}

function Greeting({ name }: { name: string }) {
  return <p>Привет, {name || 'гость'}!</p>;
}

function NameCard() {
  const [name, setName] = useState('');

  return (
    <div>
      <h3>Задача 2: имя в двух компонентах</h3>
      <NameInput name={name} changeName={setName} />
      <Greeting name={name} />
    </div>
  );
}

function ColorPreview({ color }: { color: string }) {
  return <div style={{ background: color, width: 120, height: 40 }} />;
}

function ColorPicker({ color, changeColor }: { color: string; changeColor: (value: string) => void }) {
  return (
    <p>
      Цвет:{' '}
      <input
        type="color"
        value={color}
        onChange={event => changeColor(event.target.value)}
      />
    </p>
  );
}

function ColorBox() {
  const [color, setColor] = useState('#90caf9');

  return (
    <div>
      <h3>Задача 3: цвет в двух компонентах</h3>
      <ColorPicker color={color} changeColor={setColor} />
      <ColorPreview color={color} />
    </div>
  );
}

const PrimeConceptsLiftingStateUp = () => {
  return (
    <div>
      <Calculator />
      <Counter />
      <NameCard />
      <ColorBox />
    </div>
  );
};

export default PrimeConceptsLiftingStateUp;
