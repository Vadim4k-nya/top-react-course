import type { MouseEvent } from 'react';

const PrimeFunctionsEventObjectParams = () => {
  function showOne(arg: string) {
    console.log(arg);
  }

  function showTwo(arg: string, event: MouseEvent<HTMLButtonElement>) {
    console.log(arg, event);
  }

  function showEventFirst(event: MouseEvent<HTMLButtonElement>, arg: string) {
    console.log(event, arg);
  }

  function showEventMiddle(
    arg1: string,
    event: MouseEvent<HTMLButtonElement>,
    arg2: string
  ) {
    console.log(arg1, event, arg2);
  }

  return (
    <div>
      <button onClick={() => showOne('eee')}>один параметр</button>
      <button onClick={event => showTwo('eee', event)}>два параметра</button>
      <button onClick={event => showEventFirst(event, 'eee')}>
        событие первым
      </button>
      <button onClick={event => showEventMiddle('aaa', event, 'bbb')}>
        событие между
      </button>
    </div>
  );
};

export default PrimeFunctionsEventObjectParams;