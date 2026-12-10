import type { MouseEvent } from 'react';

const PrimeFunctionsEventObject = () => {
  function showEvent(event: MouseEvent<HTMLButtonElement>) {
    console.log(event);
  }

  function showTarget(event: MouseEvent<HTMLButtonElement>) {
    console.log(event.target);
  }

  return (
    <div>
      <button onClick={showEvent}>event</button>
      <button onClick={showTarget}>target</button>
    </div>
  );
};

export default PrimeFunctionsEventObject;