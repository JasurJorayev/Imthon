import { Router } from "express";
import {router as categoresRouter} from './categories.route.js'
import {router as booksRouter} from './books.route.js'
import {router as authRouter} from './auth.route.js'

const router=new Router()

router.use('/auth', authRouter)
router.use('/books',booksRouter)
router.use('/categories',categoresRouter)

export { router }