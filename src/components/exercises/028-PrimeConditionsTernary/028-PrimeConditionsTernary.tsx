const PrimeConditionsTernary = () => {
  const age = 19;

  return (
    <div>
      {age > 18 ? <p>Пользователь совершеннолетний</p> : <p>Пользователь несовершеннолетний</p>}
    </div>
  );
};

export default PrimeConditionsTernary;