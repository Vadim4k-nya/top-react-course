import { MyContext } from './MyContext';

const SupremeHooksContext = () => {
  return (
    <MyContext.Provider value="small box :)">
      <div>
        <p>
          Контекст создан в отдельном файле <code>MyContext.ts</code> и
          импортирован в компонент.
        </p>
      </div>
    </MyContext.Provider>
  );
};

export default SupremeHooksContext;
