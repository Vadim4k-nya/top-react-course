import { useEffect } from 'react';

const SupremeHooksUseEffectIntro = () => {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'React App — useEffect';

    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <div>
      <h1>React App</h1>
      <p>Тайтл страницы изменён через useEffect. Посмотрите на вкладку браузера.</p>
    </div>
  );
};

export default SupremeHooksUseEffectIntro;
