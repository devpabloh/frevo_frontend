import { NavLink, Outlet } from 'react-router'
import { cx } from '@/lib/cva'

const link = ({ isActive }: { isActive: boolean }) =>
  cx('px-3 py-2', isActive && 'font-bold text-brand-500')

export function RootLayout() {
  return (
    <>
      <nav>
        <NavLink to="/" className={link} end>
          Inicio
        </NavLink>
        <NavLink to="/sobre" className={link}>
          Sobre
        </NavLink>
      </nav>
      <main>
        <Outlet />
      </main>
    </>
  )
}
