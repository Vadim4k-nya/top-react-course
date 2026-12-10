import { useState, useTransition } from 'react';
import type { ChangeEvent } from 'react';

const products = Array.from({ length: 300 }, (_, index) => `product ${index + 1}`);

function ProductList({ products }: { products: string[] }) {
  return (
    <ul>
      {products.map(product => (
        <li key={product}>{product}</li>
      ))}
    </ul>
  );
}

const SupremeHooksUseTransition = () => {
  const [isPending, startTransition] = useTransition();
  const [filterTerm, setFilterTerm] = useState('');

  const filteredProducts = products.filter(product =>
    product.includes(filterTerm),
  );

  function updateFilterHandler(event: ChangeEvent<HTMLInputElement>) {
    const value = event.target.value;

    startTransition(() => {
      setFilterTerm(value);
    });
  }

  return (
    <div>
      <input type="text" onChange={updateFilterHandler} />
      {isPending && <p>updating ...</p>}
      <p>Найдено: {filteredProducts.length}</p>
      <ProductList products={filteredProducts} />
    </div>
  );
};

export default SupremeHooksUseTransition;
