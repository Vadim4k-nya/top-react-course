const PrimeConditionsReturn = () => {
  const isAdmin = true;

  if (isAdmin) {
    return (
      <div>
        <p>Вы администратор</p>
        <p>Вам доступны все разделы</p>
      </div>
    );
  }

  return null;
};

export default PrimeConditionsReturn;