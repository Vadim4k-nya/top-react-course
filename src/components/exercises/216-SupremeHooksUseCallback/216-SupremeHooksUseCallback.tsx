import { memo, useCallback, useState } from 'react';

type ProductsProps = {
  items: string[];
  addItem: () => void;
};

const Products = memo(function Products({ items, addItem }: ProductsProps) {
  console.log('products render');

  return (
    <div>
      <h3>Our products</h3>
      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
      <button onClick={addItem}>add product</button>
    </div>
  );
});

const SupremeHooksUseCallback = () => {
  const [text, setText] = useState('text');
  const [items, setItems] = useState<string[]>([]);

  const addItem = useCallback(() => {
    setItems(prev => [...prev, `product${prev.length + 1}`]);
  }, []);

  return (
    <div>
      <p onClick={() => setText(text + '!')}>{text}</p>
      <Products items={items} addItem={addItem} />
      <p>
        Клик по абзацу не перерисовывает <code>Products</code>, потому что
        функция <code>addItem</code> закэширована через <code>useCallback</code>.
      </p>
    </div>
  );
};

export default SupremeHooksUseCallback;
