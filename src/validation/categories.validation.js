import Joi from 'joi'

const addEmployerSchema = Joi.object({
    name: Joi.string().min(5).max(15).required().messages({
        'string.min': 'Ism minimum 5 ta belgidan iborat bolsin',
        'string.max': 'Ism maxsimum 15 ta belgidan iborat bolsin',
        'any.required': 'Ism kiritilishi majburiy'
    })
})

const uptadeEmployerSchema = Joi.object({
    name: Joi.string().min(5).max(15).required().messages({
        'string.min': 'Ism minimum 5 ta belgidan iborat bolsin',
        'string.max': 'Ism maxsimum 15 ta belgidan iborat bolsin',
        'any.required': 'Ism kiritilishi majburiy'
    })
})

export { addEmployerSchema, uptadeEmployerSchema }
