import { Router } from 'express'
import { searchCategories, addCategories, updateCategories } from '../controller/categories.controller.js'

import { validate } from '../middleware/validate.middleware.js'
import { authMiddleware } from '../middleware/auth.middleware.js'

import { addEmployerSchema, uptadeEmployerSchema } from '../validation/categories.validation.js'

const router = new Router()

router
    .get('/', searchCategories)
    .post('/add', authMiddleware, validate(addEmployerSchema), addCategories)
    .put('/:id', authMiddleware, validate(uptadeEmployerSchema), updateCategories)

export { router }
