const PrimeJsxRunningCode = () => {
  const num1 = 3;
  const num2 = 2;
  const num = 4;
  const name = 'john';
  const surname = 'smit';

  return (
    <div>
      <p>result: {num1 ** num2}</p>
      <p>result: {name + ' ' + surname}</p>
      <p>result: {Math.sqrt(num)}</p>
    </div>
  );
};

export default PrimeJsxRunningCode;