import { Router } from 'express'
import { register, login, verifyOtp, resendOtp } from '../controller/auth.controller.js'
import { validate } from '../middleware/validate.middleware.js'
import { registerSchema, loginSchema, verifyOtpSchema, resendOtpSchema } from '../validation/auth.validation.js'

const router = new Router()

router
    .post('/register', validate(registerSchema), register)
    .post('/login', validate(loginSchema), login)
    .post('/verify-otp', validate(verifyOtpSchema), verifyOtp)
    .post('/resend-otp', validate(resendOtpSchema), resendOtp)

export { router }
