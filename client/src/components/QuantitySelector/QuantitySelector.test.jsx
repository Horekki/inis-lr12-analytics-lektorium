import { useState } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import QuantitySelector from './QuantitySelector.jsx'

// Обёртка со своим state: проверяем поведение так, как его видит пользователь
function Harness({ start = 1 }) {
  const [value, setValue] = useState(start)
  return <QuantitySelector value={value} onChange={setValue} />
}

// Вариант 3, п. 2: счётчик не опускается ниже 1
describe('QuantitySelector', () => {
  it('по умолчанию показывает 1 и блокирует «−»', () => {
    render(<Harness />)
    expect(screen.getByText('1')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Уменьшить' })).toBeDisabled()
  })

  it('«+» увеличивает, «−» уменьшает, но не ниже 1', async () => {
    const user = userEvent.setup()
    render(<Harness />)
    await user.click(screen.getByRole('button', { name: 'Увеличить' }))
    await user.click(screen.getByRole('button', { name: 'Увеличить' }))
    expect(screen.getByText('3')).toBeInTheDocument()

    const minus = screen.getByRole('button', { name: 'Уменьшить' })
    await user.click(minus)
    await user.click(minus)
    expect(screen.getByText('1')).toBeInTheDocument()
    expect(minus).toBeDisabled()
  })

  it('при value = 1 не вызывает onChange с числом меньше 1', async () => {
    const onChange = jest.fn()
    render(<QuantitySelector value={1} onChange={onChange} />)
    // MUI ставит disabled-кнопке pointer-events: none; отключаем проверку, чтобы клик реально «прошёл»
    const user = userEvent.setup({ pointerEventsCheck: 0 })
    await user.click(screen.getByRole('button', { name: 'Уменьшить' }))
    expect(onChange).not.toHaveBeenCalled()
  })
})
