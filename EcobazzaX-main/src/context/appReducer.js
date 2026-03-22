import { productsById } from '../data/products'
import { calcImpact } from '../utils/impact'

export const initialState = {
  auth: {
    user: null,
    token: null,
  },
  cart: {
    items: [],
    greenestMode: {
      enabled: false,
      originalItems: null,
      co2Reduced: 0,
    },
  },
  settings: {
    carbonBudget: null,
  },
  ui: {
    altModal: {
      open: false,
      productId: null,
      alternativeId: null,
      hasAlternative: false,
    },
    aiAdvisor: {
      open: false,
      loading: false,
      error: null,
      result: null,
    },
    toasts: [],
  },
  impact: {
    co2Saved: 0,
    plasticSaved: 0,
    co2Emitted: 0,
    treeEquivalent: 0,
  },
  history: {
    orders: [],
    streak: {
      current: 0,
      longest: 0,
    },
    packagingReturns: 0,
  },
}

function withImpact(state) {
  return {
    ...state,
    impact: calcImpact(state.cart.items, productsById),
  }
}

export function appReducer(state, action) {
  switch (action.type) {
    // -----------------------------
    // Auth
    // -----------------------------
    case 'AUTH_SET_SESSION': {
      return {
        ...state,
        auth: { user: action.payload.user, token: action.payload.token },
      }
    }
    case 'AUTH_LOGOUT': {
      return {
        ...state,
        auth: { user: null, token: null },
      }
    }

    // -----------------------------
    // Cart
    // -----------------------------
    case 'CART_SET': {
      const next = {
        ...state,
        cart: {
          ...state.cart,
          items: action.payload.items || [],
        },
      }
      return withImpact(next)
    }
    case 'CART_ADD': {
      const productId = action.payload.productId
      const qtyToAdd = Math.max(1, Number(action.payload.qty) || 1)
      const existing = state.cart.items.find((i) => i.productId === productId)

      const items = existing
        ? state.cart.items.map((i) =>
            i.productId === productId ? { ...i, qty: i.qty + qtyToAdd } : i,
          )
        : [...state.cart.items, { productId, qty: qtyToAdd }]

      return withImpact({
        ...state,
        cart: {
          ...state.cart,
          items,
        },
      })
    }
    case 'CART_REMOVE': {
      const items = state.cart.items.filter((i) => i.productId !== action.payload.productId)
      return withImpact({
        ...state,
        cart: {
          ...state.cart,
          items,
        },
      })
    }
    case 'CART_SET_QTY': {
      const productId = action.payload.productId
      const qty = Math.max(1, Math.min(99, Number(action.payload.qty) || 1))
      const items = state.cart.items.map((i) => (i.productId === productId ? { ...i, qty } : i))
      return withImpact({
        ...state,
        cart: {
          ...state.cart,
          items,
        },
      })
    }
    case 'CART_CLEAR': {
      return withImpact({
        ...state,
        cart: {
          ...state.cart,
          items: [],
          greenestMode: {
            enabled: false,
            originalItems: null,
            co2Reduced: 0,
          },
        },
      })
    }

    case 'CART_APPLY_GREEN_MODE': {
      if (state.cart.greenestMode.enabled) return state

      const originalItems = state.cart.items
      if (!originalItems.length) {
        return {
          ...state,
          cart: {
            ...state.cart,
            greenestMode: {
              enabled: false,
              originalItems: null,
              co2Reduced: 0,
            },
          },
        }
      }

      const merged = new Map()
      let reduction = 0

      for (const item of originalItems) {
        const current = productsById[item.productId]
        if (!current) continue

        let targetId = item.productId
        const qty = Math.max(1, Number(item.qty) || 1)

        const altId = current.sustainableAltId
        const alt = altId ? productsById[altId] : null

        if (alt && (current.carbonEmission || 0) > (alt.carbonEmission || 0)) {
          targetId = alt.id
          const diff = (Number(current.carbonEmission) || 0) - (Number(alt.carbonEmission) || 0)
          reduction += diff * qty
        }

        const existingQty = merged.get(targetId) || 0
        merged.set(targetId, existingQty + qty)
      }

      const items = Array.from(merged.entries()).map(([productId, qty]) => ({
        productId,
        qty,
      }))

      const next = {
        ...state,
        cart: {
          ...state.cart,
          items,
          greenestMode: {
            enabled: true,
            originalItems,
            co2Reduced: Math.round(reduction * 100) / 100,
          },
        },
      }
      return withImpact(next)
    }

    case 'CART_DISABLE_GREEN_MODE': {
      const originalItems = state.cart.greenestMode.originalItems
      if (!originalItems) {
        return {
          ...state,
          cart: {
            ...state.cart,
            greenestMode: {
              enabled: false,
              originalItems: null,
              co2Reduced: 0,
            },
          },
        }
      }

      const next = {
        ...state,
        cart: {
          ...state.cart,
          items: originalItems,
          greenestMode: {
            enabled: false,
            originalItems: null,
            co2Reduced: 0,
          },
        },
      }
      return withImpact(next)
    }

    // -----------------------------
    // Settings
    // -----------------------------
    case 'SET_CARBON_BUDGET': {
      return {
        ...state,
        settings: {
          ...state.settings,
          carbonBudget: action.payload.budget,
        },
      }
    }

    // -----------------------------
    // History / orders / streak
    // -----------------------------
    case 'RECORD_ORDER': {
      const order = action.payload.order
      const prevOrders = state.history.orders
      const last = prevOrders[prevOrders.length - 1]

      const eco = Boolean(order.eco)
      let current = state.history.streak.current
      let longest = state.history.streak.longest

      if (eco) {
        if (last && last.eco) {
          current += 1
        } else {
          current = 1
        }
        if (current > longest) longest = current
      } else {
        current = 0
      }

      return {
        ...state,
        history: {
          orders: [...prevOrders, order],
          streak: { current, longest },
          packagingReturns: state.history.packagingReturns + (order.packagingReturned ? 1 : 0),
        },
      }
    }

    // -----------------------------
    // Alternative modal
    // -----------------------------
    case 'ALT_MODAL_OPEN': {
      if (state.ui.altModal.open) return state
      return {
        ...state,
        ui: {
          ...state.ui,
          altModal: {
            open: true,
            productId: action.payload.productId,
            alternativeId: action.payload.alternativeId,
            hasAlternative: Boolean(action.payload.hasAlternative),
          },
        },
      }
    }
    case 'ALT_MODAL_CLOSE': {
      return {
        ...state,
        ui: {
          ...state.ui,
          altModal: { open: false, productId: null, alternativeId: null, hasAlternative: false },
        },
      }
    }

    // -----------------------------
    // Toasts
    // -----------------------------
    case 'TOAST_PUSH': {
      const toasts = [...state.ui.toasts, action.payload.toast]
      return { ...state, ui: { ...state.ui, toasts } }
    }
    case 'TOAST_DISMISS': {
      const toasts = state.ui.toasts.filter((t) => t.id !== action.payload.id)
      return { ...state, ui: { ...state.ui, toasts } }
    }

    // -----------------------------
    // AI advisor
    // -----------------------------
    case 'AI_REQUEST_START': {
      return {
        ...state,
        ui: {
          ...state.ui,
          aiAdvisor: {
            open: true,
            loading: true,
            error: null,
            result: null,
          },
        },
      }
    }
    case 'AI_REQUEST_SUCCESS': {
      return {
        ...state,
        ui: {
          ...state.ui,
          aiAdvisor: {
            open: true,
            loading: false,
            error: null,
            result: action.payload.result,
          },
        },
      }
    }
    case 'AI_REQUEST_ERROR': {
      return {
        ...state,
        ui: {
          ...state.ui,
          aiAdvisor: {
            open: true,
            loading: false,
            error: action.payload.error,
            result: null,
          },
        },
      }
    }
    case 'AI_MODAL_CLOSE': {
      return {
        ...state,
        ui: {
          ...state.ui,
          aiAdvisor: {
            open: false,
            loading: false,
            error: null,
            result: null,
          },
        },
      }
    }

    default:
      return state
  }
}

