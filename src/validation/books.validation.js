import Joi from 'joi'

const addJobsSchema = Joi.object({
    title: Joi.string().min(3).max(120).required().messages({
        'string.min': 'Sarlavha minimum 3 ta belgidan iborat bolsin',
        'string.max': 'Sarlavha maksimum 120 ta belgidan iborat bolsin',
        'any.required': 'Sarlavha kiritilishi majburiy'
    }),
    author: Joi.string().min(3).max(80).required().messages({
        'string.min': 'Muallif ismi minimum 3 ta belgidan iborat bolsin',
        'string.max': 'Muallif ismi maksimum 80 ta belgidan iborat bolsin',
        'any.required': 'Muallif kiritilishi majburiy'
    }),
    price: Joi.number().positive().required().messages({
        'number.positive': 'Narx musbat son bolishi shart',
        'any.required': 'Narx kiritilishi majburiy'
    }),
    category_id: Joi.number().integer().positive().required().messages({
        'number.integer': 'Kategoriya id son bolishi shart',
        'number.positive': 'Kategoriya id musbat son bolishi shart',
        'any.required': 'Kategoriya id majburiy'
    })
})

const uptadeJobsScheme = Joi.object({
    title: Joi.string().min(3).max(120).required().messages({
        'string.min': 'Sarlavha minimum 3 ta belgidan iborat bolsin',
        'string.max': 'Sarlavha maksimum 120 ta belgidan iborat bolsin',
        'any.required': 'Sarlavha kiritilishi majburiy'
    }),
    author: Joi.string().min(3).max(80).required().messages({
        'string.min': 'Muallif ismi minimum 3 ta belgidan iborat bolsin',
        'string.max': 'Muallif ismi maksimum 80 ta belgidan iborat bolsin',
        'any.required': 'Muallif kiritilishi majburiy'
    }),
    price: Joi.number().positive().required().messages({
        'number.positive': 'Narx musbat son bolishi shart',
        'any.required': 'Narx kiritilishi majburiy'
    }),
    category_id: Joi.number().integer().positive().required().messages({
        'number.integer': 'Kategoriya id son bolishi shart',
        'number.positive': 'Kategoriya id musbat son bolishi shart',
        'any.required': 'Kategoriya id majburiy'
    })
})

export { addJobsSchema, uptadeJobsScheme }
