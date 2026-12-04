import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';

test('mantiene independientes los contadores de Hooks y de clase', () => {
  render(<App />);

  const hooksCounter = within(screen.getByRole('region', { name: 'Contador con Hooks' }));
  const classCounter = within(screen.getByRole('region', { name: 'Contador con clase' }));

  expect(hooksCounter.getByText('0')).toBeInTheDocument();
  expect(classCounter.getByText('0')).toBeInTheDocument();
  expect(classCounter.getByRole('button', { name: 'Decrementar' })).toBeDisabled();

  fireEvent.click(hooksCounter.getByRole('button', { name: 'Incrementar' }));
  fireEvent.click(hooksCounter.getByRole('button', { name: 'Incrementar' }));
  fireEvent.click(classCounter.getByRole('button', { name: 'Incrementar' }));

  expect(hooksCounter.getByText('2')).toBeInTheDocument();
  expect(classCounter.getByText('1')).toBeInTheDocument();

  fireEvent.click(hooksCounter.getByRole('button', { name: 'Reiniciar' }));
  expect(hooksCounter.getByText('0')).toBeInTheDocument();
  expect(classCounter.getByText('1')).toBeInTheDocument();
});
