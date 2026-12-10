import { createContext, useContext, useState } from 'react';

const AgeContext = createContext(50);

function Grandson() {
  const age = useContext(AgeContext);

  return <p>Возраст внука: {age / 2}</p>;
}

function Daughter() {
  const age = useContext(AgeContext);

  return (
    <div>
      <p>Возраст дочери: {age}</p>
      <Grandson />
    </div>
  );
}

function Parent() {
  return (
    <div>
      <Daughter />
    </div>
  );
}

const SupremeHooksContextUpdate = () => {
  const [age, setAge] = useState(50);

  return (
    <AgeContext.Provider value={age}>
      <Parent />
      <button onClick={() => setAge(age - 2)}>уменьшить возраст на 2</button>
    </AgeContext.Provider>
  );
};

export default SupremeHooksContextUpdate;
