import { Router } from 'express'
import { authMiddleware } from '../middleware/authMiddleware.js'
import { listOrders } from '../controllers/orderController.js'

const router = Router()

router.get('/orders', authMiddleware, listOrders)

export default router

