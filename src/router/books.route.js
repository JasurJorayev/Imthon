
import {Router} from 'express'
import {search,add, update} from '../controller/books.controller.js'
import {validate} from '../middleware/validate.middleware.js'
import {addJobsSchema,uptadeJobsScheme} from '../validation/books.validation.js'

const router=new Router()

router
    .get('/',search)
    .post('/add',validate(addJobsSchema),add)
    .put('/:id',validate(uptadeJobsScheme), update)

export {router}
