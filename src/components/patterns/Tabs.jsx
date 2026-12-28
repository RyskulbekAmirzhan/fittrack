import { createContext, useContext, useId, useState } from 'react';
import PropTypes from 'prop-types';

// Compound Components: Tabs — «родитель», Tabs.List / Tabs.Tab / Tabs.Panel — части.
// Они общаются через Context, поэтому пользователь собирает вкладки как конструктор из JSX.
const TabsContext = createContext(null);

function useTabs() {
  const ctx = useContext(TabsContext);
  if (!ctx) throw new Error('Tabs.Tab и Tabs.Panel нужно использовать внутри <Tabs>');
  return ctx;
}

export default function Tabs({ defaultValue, children }) {
  const [active, setActive] = useState(defaultValue);
  const baseId = useId(); // связывает кнопку вкладки и её панель через id
  return (
    <TabsContext.Provider value={{ active, setActive, baseId }}>
      <div className="tabs">{children}</div>
    </TabsContext.Provider>
  );
}
Tabs.propTypes = { defaultValue: PropTypes.string.isRequired, children: PropTypes.node.isRequired };

// Клавиатура: стрелки, Home и End переключают вкладки, Tab переходит к содержимому
function List({ children, label }) {
  const handleKeyDown = (event) => {
    const tabs = [...event.currentTarget.querySelectorAll('[role="tab"]')];
    const current = tabs.indexOf(document.activeElement);
    const targets = {
      ArrowRight: (current + 1) % tabs.length,
      ArrowLeft: (current - 1 + tabs.length) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    };
    const next = tabs[targets[event.key]];
    if (!next) return;
    event.preventDefault();
    next.focus();
    next.click();
  };
  return <div className="tabs__list" role="tablist" aria-label={label} onKeyDown={handleKeyDown}>{children}</div>;
}
List.propTypes = { label: PropTypes.string, children: PropTypes.node.isRequired };

function Tab({ value, children }) {
  const { active, setActive, baseId } = useTabs();
  const selected = active === value;
  return (
    <button
      type="button"
      role="tab"
      id={`${baseId}-tab-${value}`}
      aria-selected={selected}
      aria-controls={selected ? `${baseId}-panel-${value}` : undefined}
      tabIndex={selected ? 0 : -1}
      className={`tabs__tab ${selected ? 'is-active' : ''}`}
      onClick={() => setActive(value)}
    >
      {children}
    </button>
  );
}
Tab.propTypes = { value: PropTypes.string.isRequired, children: PropTypes.node.isRequired };

function Panel({ value, children }) {
  const { active, baseId } = useTabs();
  if (active !== value) return null;
  return (
    <div role="tabpanel" id={`${baseId}-panel-${value}`} aria-labelledby={`${baseId}-tab-${value}`} className="tabs__panel">
      {children}
    </div>
  );
}
Panel.propTypes = { value: PropTypes.string.isRequired, children: PropTypes.node.isRequired };

Tabs.List = List;
Tabs.Tab = Tab;
Tabs.Panel = Panel;
