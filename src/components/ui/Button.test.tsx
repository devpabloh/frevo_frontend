import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Button } from './Button'

describe('Button', () => {
  it('renderiza o texto e chama onClick', async () => {
    const onClick = vi.fn()
    render(<Button onClick={onClick}>Salvar</Button>)
    await userEvent.click(screen.getByRole('button', { name: 'Salvar' }))
    expect(onClick).toHaveBeenCalledOnce()
  })

  it('className externo vence a variante (twMerge)', () => {
    render(<Button className="bg-red-500">X</Button>)
    const btn = screen.getByRole('button')
    expect(btn).toHaveClass('bg-red-500')
    expect(btn).not.toHaveClass('bg-brand-500')
  })
})
