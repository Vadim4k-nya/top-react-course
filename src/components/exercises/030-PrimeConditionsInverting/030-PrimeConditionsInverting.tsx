const PrimeConditionsInverting = () => {
  const isAuth = false;

  return <div>{!isAuth && <p>пожалуйста, авторизуйтесь</p>}</div>;
};

export default PrimeConditionsInverting;