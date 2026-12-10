const PrimeConditionsLogicalAnd = () => {
  const isAuth = true;

  return <div>{isAuth && <p>вы авторизованы</p>}</div>;
};

export default PrimeConditionsLogicalAnd;