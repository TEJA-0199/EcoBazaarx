import { NavLink } from 'react-router-dom'
import { useApp } from '../hooks/useApp'
import { IconCart, IconHome, IconImpact, IconShop, IconUser } from './icons'

function itemClass({ isActive }) {
  return `tap-highlight-none flex flex-1 flex-col items-center gap-1 rounded-xl px-2 py-2 text-[11px] font-semibold transition-all duration-300 ${
    isActive ? 'bg-eco-section/45 text-eco-primary' : 'text-eco-primary/75 hover:bg-eco-section/30'
  }`
}

export function BottomNav() {
  const { state } = useApp()
  const count = state.cart.items.reduce((sum, i) => sum + (Number(i.qty) || 0), 0)
  const role = state.auth.user?.role || 'user'

  return (
    <div className="md:hidden">
      <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-eco-section/70 bg-eco-bg/95 px-3 py-2 backdrop-blur">
        <div className="mx-auto flex w-full max-w-2xl items-center gap-2">
          {role === 'admin' ? (
            <>
              <NavLink to="/admin" end className={itemClass}>
                <IconHome className="h-5 w-5" />
                Admin
              </NavLink>
              <NavLink to="/shop" className={itemClass}>
                <IconShop className="h-5 w-5" />
                Shop
              </NavLink>
            </>
          ) : (
            <>
              <NavLink to="/" end className={itemClass}>
                <IconHome className="h-5 w-5" />
                Home
              </NavLink>
              <NavLink to="/shop" className={itemClass}>
                <IconShop className="h-5 w-5" />
                Shop
              </NavLink>
            </>
          )}
          <NavLink to="/cart" className={itemClass}>
            <span className="relative">
              <IconCart className="h-5 w-5" />
              {count ? (
                <span className="absolute -right-2 -top-2 rounded-full bg-eco-highlight px-1.5 py-0.5 text-[10px] font-bold text-eco-bg shadow-softSm">
                  {count}
                </span>
              ) : null}
            </span>
            Cart
          </NavLink>
          <NavLink to="/impact" className={itemClass}>
            <IconImpact className="h-5 w-5" />
            Impact
          </NavLink>
          <NavLink to={role === 'admin' ? '/admin' : '/profile'} className={itemClass}>
            <IconUser className="h-5 w-5" />
            {state.auth.token ? (role === 'admin' ? 'Admin' : 'Profile') : 'Login'}
          </NavLink>
        </div>
      </div>
    </div>
  )
}

