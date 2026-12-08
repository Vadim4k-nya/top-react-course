import type { ReactElement } from 'react';

const PrimeFormingLoopTagsArray = () => {
  const arr: ReactElement[] = [];

  for (let i = 1; i <= 5; i++) {
    arr.push(<li>{i}</li>);
  }

  return <ul>{arr}</ul>;
};

export default PrimeFormingLoopTagsArray;