import Joi from 'joi'

const registerSchema = Joi.object({
    username: Joi.string().min(3).max(30).required().messages({
        'string.min': 'Ism minimum 3 ta belgidan iborat bolsin',
        'string.max': 'Ism maksimum 30 ta belgidan iborat bolsin',
        'any.required': 'Ism kiritilishi majburiy'
    }),
    email: Joi.string().email().required().messages({
        'string.email': 'Email formati notogri',
        'any.required': 'Email kiritilishi majburiy'
    }),
    password: Joi.string().min(6).max(50).required().messages({
        'string.min': 'Parol minimum 6 ta belgidan iborat bolsin',
        'string.max': 'Parol maksimum 50 ta belgidan iborat bolsin',
        'any.required': 'Parol kiritilishi majburiy'
    })
})

const loginSchema = Joi.object({
    email: Joi.string().email().required().messages({
        'string.email': 'Email formati notogri',
        'any.required': 'Email kiritilishi majburiy'
    }),
    password: Joi.string().min(6).required().messages({
        'string.min': 'Parol minimum 6 ta belgidan iborat bolsin',
        'any.required': 'Parol kiritilishi majburiy'
    })
})

const verifyOtpSchema = Joi.object({
    email: Joi.string().email().required().messages({
        'string.email': 'Email formati notogri',
        'any.required': 'Email kiritilishi majburiy'
    }),
    otp: Joi.string().length(6).required().messages({
        'string.length': 'OTP kodi 6 ta raqamdan iborat bolishi shart',
        'any.required': 'OTP kodi kiritilishi majburiy'
    })
})

const resendOtpSchema = Joi.object({
    email: Joi.string().email().required().messages({
        'string.email': 'Email formati notogri',
        'any.required': 'Email kiritilishi majburiy'
    })
})

export { registerSchema, loginSchema, verifyOtpSchema, resendOtpSchema }
