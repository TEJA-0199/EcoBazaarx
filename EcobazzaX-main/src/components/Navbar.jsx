import { Link, NavLink } from 'react-router-dom'
import { useApp } from '../hooks/useApp'
import { Container } from './Container'
import { Button } from './Button'
import { IconCart, IconImpact, IconLeaf, IconUser } from './icons'

function navClass({ isActive }) {
  return `rounded-xl px-3 py-2 text-sm font-medium transition-all duration-300 ${
    isActive ? 'bg-eco-section/45 text-eco-primary' : 'text-eco-primary/80 hover:bg-eco-section/35'
  }`
}

export function Navbar() {
  const { state, actions } = useApp()
  const count = state.cart.items.reduce((sum, i) => sum + (Number(i.qty) || 0), 0)
  const role = state.auth.user?.role || 'user'

  return (
    <div className="hidden md:block md:sticky md:top-0 md:z-40">
      <div className="border-b border-eco-section/60 bg-eco-bg/90 backdrop-blur">
        <Container className="py-3">
          <div className="flex items-center justify-between gap-4">
            <Link to="/" className="flex items-center gap-2 text-eco-primary lift rounded-xl px-2 py-1">
              <IconLeaf className="h-5 w-5" />
              <div className="text-sm font-semibold tracking-wide">EcoBazarX</div>
            </Link>

            <nav className="flex items-center gap-1">
              {role === 'admin' ? (
                <>
                  <NavLink to="/admin" className={navClass} end>
                    Admin Dashboard
                  </NavLink>
                  <NavLink to="/admin/products" className={navClass}>
                    Manage Products
                  </NavLink>
                  <NavLink to="/admin/orders" className={navClass}>
                    Orders
                  </NavLink>
                  <NavLink to="/admin/users" className={navClass}>
                    Users
                  </NavLink>
                  <NavLink to="/admin/analytics" className={navClass}>
                    Sustainability Analytics
                  </NavLink>
                </>
              ) : (
                <>
                  <NavLink to="/" className={navClass} end>
                    Home
                  </NavLink>
                  <NavLink to="/shop" className={navClass}>
                    Shop
                  </NavLink>
                  <NavLink to="/impact" className={navClass}>
                    Impact
                  </NavLink>
                </>
              )}
            </nav>

            <div className="flex items-center gap-2">
              <Link to="/impact" className="rounded-xl p-2 text-eco-primary/80 transition-all duration-300 hover:bg-eco-section/35">
                <IconImpact className="h-5 w-5" />
              </Link>

              <Link to="/cart" className="relative rounded-xl p-2 text-eco-primary/80 transition-all duration-300 hover:bg-eco-section/35">
                <IconCart className="h-5 w-5" />
                {count ? (
                  <span className="absolute -right-1 -top-1 rounded-full bg-eco-highlight px-1.5 py-0.5 text-[10px] font-bold text-eco-bg shadow-softSm">
                    {count}
                  </span>
                ) : null}
              </Link>

              {state.auth.token ? (
                <>
                  <Link
                    to={role === 'admin' ? '/admin' : '/profile'}
                    className="rounded-xl p-2 text-eco-primary/80 transition-all duration-300 hover:bg-eco-section/35"
                  >
                    <IconUser className="h-5 w-5" />
                  </Link>
                  <Button variant="subtle" className="lift" onClick={actions.logout}>
                    Logout
                  </Button>
                </>
              ) : (
                <Button as={Link} to="/login" variant="subtle" className="lift">
                  Sign in
                </Button>
              )}
            </div>
          </div>
        </Container>
      </div>
    </div>
  )
}

