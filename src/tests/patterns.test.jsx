import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import Tabs from '../components/patterns/Tabs';
import Accordion from '../components/patterns/Accordion';

describe('Tabs (Compound Components)', () => {
  const setup = () =>
    render(
      <Tabs defaultValue="a">
        <Tabs.List>
          <Tabs.Tab value="a">Первая</Tabs.Tab>
          <Tabs.Tab value="b">Вторая</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="a">Текст А</Tabs.Panel>
        <Tabs.Panel value="b">Текст Б</Tabs.Panel>
      </Tabs>
    );

  it('показывает панель вкладки по умолчанию', () => {
    setup();
    expect(screen.getByText('Текст А')).toBeInTheDocument();
    expect(screen.queryByText('Текст Б')).not.toBeInTheDocument();
  });
  it('переключается по клику', async () => {
    setup();
    await userEvent.click(screen.getByRole('tab', { name: 'Вторая' }));
    expect(screen.getByText('Текст Б')).toBeInTheDocument();
    expect(screen.queryByText('Текст А')).not.toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Вторая' })).toHaveAttribute('aria-selected', 'true');
  });
  it('стрелка вправо переключает вкладку', async () => {
    render(
      <Tabs defaultValue="a">
        <Tabs.List label="Тест">
          <Tabs.Tab value="a">А</Tabs.Tab>
          <Tabs.Tab value="b">Б</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="a">Панель А</Tabs.Panel>
        <Tabs.Panel value="b">Панель Б</Tabs.Panel>
      </Tabs>
    );
    await userEvent.tab();
    await userEvent.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: 'Б' })).toHaveFocus();
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Панель Б');
  });

  it('часть Tabs вне <Tabs> выбрасывает понятную ошибку', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => render(<Tabs.Tab value="x">X</Tabs.Tab>)).toThrow(/внутри <Tabs>/);
    spy.mockRestore();
  });
});

describe('Accordion (Children.map + cloneElement)', () => {
  const setup = (props) =>
    render(
      <Accordion {...props}>
        <Accordion.Item title="Один">Тело 1</Accordion.Item>
        <Accordion.Item title="Два">Тело 2</Accordion.Item>
      </Accordion>
    );

  it('по умолчанию открыт только один пункт', async () => {
    setup();
    await userEvent.click(screen.getByRole('button', { name: /Один/ }));
    await userEvent.click(screen.getByRole('button', { name: /Два/ }));
    expect(screen.queryByText('Тело 1')).not.toBeInTheDocument();
    expect(screen.getByText('Тело 2')).toBeInTheDocument();
  });
  it('allowMultiple позволяет открыть несколько', async () => {
    setup({ allowMultiple: true });
    await userEvent.click(screen.getByRole('button', { name: /Один/ }));
    await userEvent.click(screen.getByRole('button', { name: /Два/ }));
    expect(screen.getByText('Тело 1')).toBeInTheDocument();
    expect(screen.getByText('Тело 2')).toBeInTheDocument();
  });
  it('повторный клик закрывает пункт', async () => {
    setup();
    const head = screen.getByRole('button', { name: /Один/ });
    await userEvent.click(head);
    await userEvent.click(head);
    expect(head).toHaveAttribute('aria-expanded', 'false');
  });
});
