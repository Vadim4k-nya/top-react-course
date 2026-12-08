function User() {
  return <p>данные юзера</p>;
}

const PrimeComponentsMultipleInstances = () => {
  return (
    <div>
      <User />
      <User />
      <User />
    </div>
  );
};

export default PrimeComponentsMultipleInstances;