import { Router } from 'express'
import { authMiddleware } from '../middleware/authMiddleware.js'
import { getCart } from '../controllers/cartController.js'

const router = Router()

router.get('/cart', authMiddleware, getCart)

export default router

