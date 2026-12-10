import type { ReactElement } from 'react';

const PrimeConditionsShow = () => {
  const isAdult = true;

  let text: ReactElement;

  if (isAdult) {
    text = <p>Пользователь совершеннолетний</p>;
  } else {
    text = <p>Пользователь несовершеннолетний</p>;
  }

  return <div>{text}</div>;
};

export default PrimeConditionsShow;