const PrimeFunctionsIntro = () => {
  function getDigitsSum(num: number) {
    return String(num)
      .split('')
      .reduce((acc, digit) => acc + Number(digit), 0);
  }

  return <div>{getDigitsSum(123)}</div>;
};

export default PrimeFunctionsIntro;