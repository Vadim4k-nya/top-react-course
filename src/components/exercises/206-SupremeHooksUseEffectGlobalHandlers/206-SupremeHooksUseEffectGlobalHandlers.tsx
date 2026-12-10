import { useEffect, useState } from 'react';

const colors = ['#ffd54f', '#a5d6a7', '#90caf9', '#f48fb1'];

function BackgroundOnClick() {
  const [color, setColor] = useState(colors[0]);

  useEffect(() => {
    function handleClick() {
      const next = colors[Math.floor(Math.random() * colors.length)];

      if (next !== undefined) {
        setColor(next);
      }
    }

    window.addEventListener('click', handleClick);

    return () => {
      window.removeEventListener('click', handleClick);
    };
  }, []);

  return (
    <div style={{ background: color, padding: 20 }}>
      Кликните в любом месте страницы — фон изменится.
    </div>
  );
}

function HideOnOutsideClick() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    function handleClick() {
      setShow(false);
    }

    if (show) {
      window.addEventListener('click', handleClick);
    }

    return () => {
      window.removeEventListener('click', handleClick);
    };
  }, [show]);

  return (
    <div>
      <a
        href="#"
        onClick={event => {
          event.preventDefault();
          event.stopPropagation();
          setShow(true);
        }}
      >
        показать блок
      </a>
      {show && (
        <div style={{ border: '1px solid #333', padding: 10, marginTop: 10 }}>
          Блок исчезнет по клику в любом месте окна.
        </div>
      )}
    </div>
  );
}

const SupremeHooksUseEffectGlobalHandlers = () => {
  return (
    <div>
      <BackgroundOnClick />
      <h3>Появление и скрытие блока</h3>
      <HideOnOutsideClick />
    </div>
  );
};

export default SupremeHooksUseEffectGlobalHandlers;
