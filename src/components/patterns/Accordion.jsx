import { Children, cloneElement, createContext, useContext, useState } from 'react';
import PropTypes from 'prop-types';

// Compound Components + Children.map/cloneElement: родитель сам нумерует детей (index),
// поэтому пользователю не нужно вручную передавать id каждому пункту.
const AccordionContext = createContext(null);

export default function Accordion({ children, allowMultiple = false }) {
  const [openIndexes, setOpenIndexes] = useState([]);

  const toggle = (index) =>
    setOpenIndexes((prev) => {
      if (prev.includes(index)) return prev.filter((i) => i !== index);
      return allowMultiple ? [...prev, index] : [index];
    });

  return (
    <AccordionContext.Provider value={{ openIndexes, toggle }}>
      <div className="accordion">
        {Children.map(children, (child, index) => cloneElement(child, { index }))}
      </div>
    </AccordionContext.Provider>
  );
}
Accordion.propTypes = { children: PropTypes.node.isRequired, allowMultiple: PropTypes.bool };

function Item({ index, title, children }) {
  const { openIndexes, toggle } = useContext(AccordionContext);
  const open = openIndexes.includes(index);
  return (
    <div className={`accordion__item ${open ? 'is-open' : ''}`}>
      <button type="button" className="accordion__head" aria-expanded={open} onClick={() => toggle(index)}>
        <span>{title}</span>
        <span aria-hidden="true">{open ? '−' : '+'}</span>
      </button>
      {open && <div className="accordion__body">{children}</div>}
    </div>
  );
}
Item.propTypes = { index: PropTypes.number, title: PropTypes.string.isRequired, children: PropTypes.node };

Accordion.Item = Item;
