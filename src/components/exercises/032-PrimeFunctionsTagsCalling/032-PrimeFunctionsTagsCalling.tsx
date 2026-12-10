const PrimeFunctionsTagsCalling = () => {
  function getDigitsSum(num: number) {
    return String(num)
      .split('')
      .reduce((acc, digit) => acc + Number(digit), 0);
  }

  return <p>{getDigitsSum(12345)}</p>;
};

export default PrimeFunctionsTagsCalling;