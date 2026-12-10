import { createContext, useContext } from 'react';

const AgeContext = createContext(42);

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

const SupremeHooksUseContext = () => {
  return (
    <AgeContext.Provider value={42}>
      <Parent />
    </AgeContext.Provider>
  );
};

export default SupremeHooksUseContext;
