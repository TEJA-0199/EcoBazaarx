import { useEffect, useMemo, useReducer } from 'react'
import { initialState, appReducer } from './appReducer'
import { productsById } from '../data/products'
import { calcImpact } from '../utils/impact'
import { readJson, writeJson } from '../utils/storage'
import { isHighEmissionProduct } from '../utils/productRules'
import { AppContext } from './AppContext'
import { requestSustainabilityAdvice } from '../utils/aiAdvisorService'
import { apiFetch } from '../utils/apiClient'

const LS_CART = 'ecobazarx_cart_v1'
const LS_USERS = 'ecobazarx_users_v1'
const LS_SESSION = 'ecobazarx_session_v1'
const LS_SETTINGS = 'ecobazarx_settings_v1'
const LS_HISTORY = 'ecobazarx_history_v1'

function initFromStorage() {
  const cart = readJson(LS_CART, { items: [] })
  const session = readJson(LS_SESSION, { user: null, token: null })
  const settings = readJson(LS_SETTINGS, { carbonBudget: null })
  const history = readJson(LS_HISTORY, {
    orders: [],
    streak: { current: 0, longest: 0 },
    packagingReturns: 0,
  })

  const next = {
    ...initialState,
    cart: {
      items: Array.isArray(cart?.items) ? cart.items : [],
      greenestMode: {
        enabled: false,
        originalItems: null,
        co2Reduced: 0,
      },
    },
    auth: session?.token ? session : initialState.auth,
    settings: {
      ...initialState.settings,
      ...settings,
    },
    history: {
      ...initialState.history,
      ...history,
      streak: {
        ...initialState.history.streak,
        ...(history.streak || {}),
      },
    },
  }
  return { ...next, impact: calcImpact(next.cart.items, productsById) }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, undefined, initFromStorage)

  // Persist critical state.
  useEffect(() => {
    writeJson(LS_CART, state.cart)
  }, [state.cart])

  useEffect(() => {
    writeJson(LS_SESSION, state.auth)
  }, [state.auth])

  useEffect(() => {
    writeJson(LS_SETTINGS, state.settings)
  }, [state.settings])

  useEffect(() => {
    writeJson(LS_HISTORY, state.history)
  }, [state.history])

  // -----------------------------
  // Toasts
  // -----------------------------
  function toast(message, type = 'info') {
    const id = `${Date.now()}_${Math.random().toString(16).slice(2)}`
    dispatch({ type: 'TOAST_PUSH', payload: { toast: { id, message, type } } })
    window.setTimeout(() => {
      dispatch({ type: 'TOAST_DISMISS', payload: { id } })
    }, 3200)
  }

  // -----------------------------
// Auth (backend JWT)
// -----------------------------

async function signup({ name, email, password }) {
  const trimmedName = String(name || '').trim()
  const trimmedEmail = String(email || '').trim().toLowerCase()
  const pwd = String(password || '')

  if (!trimmedName) {
    return { ok: false, error: 'Name is required.' }
  }

  if (!/^\S+@\S+\.\S+$/.test(trimmedEmail)) {
    return { ok: false, error: 'Enter a valid email.' }
  }

  if (pwd.length < 6) {
    return { ok: false, error: 'Password must be at least 6 characters.' }
  }

  try {
    const response = await apiFetch('/api/auth/signup', {
      method: 'POST',
      body: JSON.stringify({
        name: trimmedName,
        email: trimmedEmail,
        password: pwd,
      }),
    })

    const data = await response.json()

    if (!response.ok) {
      return { ok: false, error: data.message || 'Signup failed.' }
    }

    toast('Account created successfully.', 'success')

    return { ok: true, user: data.user }
  } catch {
    return { ok: false, error: 'Unable to reach authentication service.' }
  }
}

async function login({ email, password }) {
  const trimmedEmail = String(email || '').trim().toLowerCase()
  const pwd = String(password || '')

  if (!/^\S+@\S+\.\S+$/.test(trimmedEmail)) {
    return { ok: false, error: 'Enter a valid email.' }
  }
  if (!pwd) return { ok: false, error: 'Password is required.' }

  try {
    const response = await apiFetch('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email: trimmedEmail, password: pwd }),
    })

    const data = await response.json()

    if (!response.ok) {
      return { ok: false, error: data.message || 'Invalid email or password.' }
    }

    const session = {
      user: data.user,
      token: data.token,
    }

    dispatch({ type: 'AUTH_SET_SESSION', payload: session })

    toast('Signed in successfully.', 'success')

    return { ok: true, user: data.user }
  } catch {
    return { ok: false, error: 'Unable to reach authentication service.' }
  }
}

function logout() {
  dispatch({ type: 'AUTH_LOGOUT' })
  toast('Signed out.', 'info')
}

  // -----------------------------
  // Cart + Smart alternative modal
  // -----------------------------
  function openAlternativeModal(product) {
    const altId = product?.sustainableAltId || null
    const hasAlternative = Boolean(altId && productsById[altId])
    dispatch({
      type: 'ALT_MODAL_OPEN',
      payload: { productId: product.id, alternativeId: altId, hasAlternative },
    })
  }

  function addToCart(productId, qty = 1) {
    const product = productsById[productId]
    if (!product) return

    if (state.ui.altModal.open) return

    const shouldIntercept = isHighEmissionProduct(product)
    if (shouldIntercept) {
      openAlternativeModal(product)
      return
    }

    dispatch({ type: 'CART_ADD', payload: { productId, qty } })
    toast('Added to cart.', 'success')
  }

  function continueAnywayFromModal() {
    const pid = state.ui.altModal.productId
    if (!pid) return
    dispatch({ type: 'ALT_MODAL_CLOSE' })
    dispatch({ type: 'CART_ADD', payload: { productId: pid, qty: 1 } })
    toast('Added to cart.', 'info')
  }

  function switchToGreenerOption() {
    const pid = state.ui.altModal.productId
    const altId = state.ui.altModal.alternativeId
    if (!pid || !altId || !productsById[altId]) return

    // Ensure no duplication: remove original if it already exists, then add alternative.
    dispatch({ type: 'ALT_MODAL_CLOSE' })
    dispatch({ type: 'CART_REMOVE', payload: { productId: pid } })
    dispatch({ type: 'CART_ADD', payload: { productId: altId, qty: 1 } })
    toast('Switched to a greener option.', 'success')
  }

  function removeFromCart(productId) {
    dispatch({ type: 'CART_REMOVE', payload: { productId } })
  }

  function setCartQty(productId, qty) {
    dispatch({ type: 'CART_SET_QTY', payload: { productId, qty } })
  }

  function clearCart() {
    dispatch({ type: 'CART_CLEAR' })
  }

  function closeAltModal() {
    dispatch({ type: 'ALT_MODAL_CLOSE' })
  }

  function enableGreenestCart() {
    dispatch({ type: 'CART_APPLY_GREEN_MODE' })
    toast('Greenest Cart mode applied.', 'success')
  }

  function disableGreenestCart() {
    dispatch({ type: 'CART_DISABLE_GREEN_MODE' })
    toast('Greenest Cart mode disabled.', 'info')
  }

  function setCarbonBudget(budget) {
    const value = Number(budget)
    if (Number.isNaN(value) || value <= 0) {
      dispatch({ type: 'SET_CARBON_BUDGET', payload: { budget: null } })
      toast('Carbon budget cleared.', 'info')
      return
    }
    dispatch({ type: 'SET_CARBON_BUDGET', payload: { budget: Math.round(value * 10) / 10 } })
    toast('Carbon budget updated.', 'success')
  }

  function recordOrder({ itemsSnapshot, eco, packagingReturned }) {
    const timestamp = Date.now()
    const totals = calcImpact(itemsSnapshot, productsById)
    const co2Emitted = totals.co2Emitted
    const co2Saved = totals.co2Saved
    const plasticSaved = totals.plasticSaved

    dispatch({
      type: 'RECORD_ORDER',
      payload: {
        order: {
          id: `${timestamp}_${Math.random().toString(16).slice(2)}`,
          createdAt: timestamp,
          items: itemsSnapshot,
          eco,
          co2Emitted,
          co2Saved,
          plasticSaved,
          packagingReturned: Boolean(packagingReturned),
        },
      },
    })
  }

  async function runAiAdvisor() {
    if (!state.cart.items.length) {
      toast('Add items to your cart before running AI optimization.', 'info')
      return
    }

    dispatch({ type: 'AI_REQUEST_START' })

    try {
      const payload = {
        items: state.cart.items.map((i) => {
          const p = productsById[i.productId]
          return {
            productId: i.productId,
            qty: i.qty,
            ecoScore: p?.ecoScore ?? null,
            carbonEmission: p?.carbonEmission ?? null,
          }
        }),
        impact: state.impact,
      }

      const result = await requestSustainabilityAdvice(payload)
      dispatch({ type: 'AI_REQUEST_SUCCESS', payload: { result } })
    } catch {
      dispatch({
        type: 'AI_REQUEST_ERROR',
        payload: { error: 'UNAVAILABLE' },
      })
      toast('AI advisor is currently unavailable.', 'error')
    }
  }

  function closeAiModal() {
    dispatch({ type: 'AI_MODAL_CLOSE' })
  }

  function applyAiSuggestions(selectedIds) {
    const result = state.ui.aiAdvisor.result
    if (!result || !Array.isArray(result.suggestions) || !selectedIds?.length) {
      dispatch({ type: 'AI_MODAL_CLOSE' })
      return
    }

    const ids = new Set(selectedIds)
    const swaps = result.suggestions.filter(
      (s) => s.type === 'swap' && ids.has(s.id) && s.fromProductId && s.toProductId,
    )
    if (!swaps.length) {
      dispatch({ type: 'AI_MODAL_CLOSE' })
      return
    }

    const merged = new Map()
    for (const item of state.cart.items) {
      merged.set(item.productId, (merged.get(item.productId) || 0) + (Number(item.qty) || 0))
    }

    for (const swap of swaps) {
      const fromId = swap.fromProductId
      const toId = swap.toProductId
      const qty = Math.max(1, Number(swap.quantity) || 1)

      const currentFromQty = merged.get(fromId) || 0
      const newFromQty = Math.max(0, currentFromQty - qty)
      if (newFromQty === 0) merged.delete(fromId)
      else merged.set(fromId, newFromQty)

      const currentToQty = merged.get(toId) || 0
      merged.set(toId, currentToQty + qty)
    }

    const items = Array.from(merged.entries()).map(([productId, qty]) => ({
      productId,
      qty,
    }))

    dispatch({ type: 'CART_SET', payload: { items } })
    dispatch({ type: 'AI_MODAL_CLOSE' })
    toast('AI suggestions applied to your cart.', 'success')
  }

  const value = useMemo(
    () => ({
      state,
      dispatch,
      actions: {
        toast,
        signup,
        login,
        logout,
        addToCart,
        continueAnywayFromModal,
        switchToGreenerOption,
        closeAltModal,
        removeFromCart,
        setCartQty,
        clearCart,
        enableGreenestCart,
        disableGreenestCart,
        setCarbonBudget,
        recordOrder,
        runAiAdvisor,
        closeAiModal,
        applyAiSuggestions,
      },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [state],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

