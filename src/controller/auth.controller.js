import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { pool } from '../config/db.js'
import  {sendOtpEmail}  from '../config/maiter.js'
import {redis} from '../config/redis.js'
const generateOtp=()=> String(Math.floor(100000+Math.random()*90000))

const OTP_TTL=5*60.

const register = async (req, res) => {
    try {
        const { username, email, password } = req.body
        const existing = await pool.query
        ('SELECT id FROM users WHERE email = $1', [email])
        if (existing.rows.length > 0) {
            return res.status(409).json({
                success: false,
                message: 'Bu email allaqachon royxatdan otgan'
            })
        }
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt)

        
        const newUser = await pool.query(
            `INSERT INTO users(username, email, password)
            VALUES($1, $2, $3) RETURNING id, username, email, created_at`,
            [username, email, hashedPassword]
        )

        const otp=generateOtp()
        
        await redis.setex(`otp:${email}`,OTP_TTL , otp)


        await sendOtpEmail(email, otp)

        res.status(201).json({
            success: true,
            message: 'Foydalanuvchi muvaffaqiyatli royxatdan otdi',
            data: newUser.rows[0]
        })
    } catch (err) {
        res.status(500).json({ success: false, message: err.message })
    }
}


const login = async (req, res) => {
    try {
        const { email, password } = req.body
        const result = await pool.query('SELECT * FROM users WHERE email = $1', [email])
        if (result.rows.length === 0) {
            return res.status(401).json({
                success: false,
                message: 'Email yoki parol notogri'
            })
        }
        const user = result.rows[0]
        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: 'Email yoki parol notogri'
            })
        }
        const token = jwt.sign(
            { id: user.id, email: user.email },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN || '1d' }
        )
        res.status(200).json({
            success: true,
            message: 'Muvaffaqiyatli kirildi',
            token,
            data: {
                id: user.id,
                username: user.username,
                email: user.email
            }
        })
    } catch (err) {
        res.status(500).json({ success: false, message: err.message })
    }
}


const verifyOtp=async(req,res)=>{
    try{
        const {email ,otp } =req.body

        const result = await pool.query('SELECT * FROM users WHERE email=$1',[email])


        if(result.rows.length===0){
            return res.status(404).json({
                success:false,
                message:'Foydalanuvchi topilmadi'
            })
        }
        const user=result.rows[0]
        console.log(user);
        
        if(user.is_verified){
            return res.status(400).json({
                success:false,
                message:'Email allaqachon tastiqlangan'
            })
        }

        const cacheOtp= await redis.get(`otp:${email}`)
       
        

        if(!cacheOtp){
            return res.status(400).json({
                success:false,
                message:'Tastiqlash kodining muddati otgan'
            })
        }

        if(cacheOtp!==otp){
            return res.status(400).json({
                success:false,
                message:'Tastiqlash kodi notogri '
            })
        }
        
        await pool.query(
            'UPDATE users SET is_verified=TRUE  WHERE id =$1', [user.id]
        )
        res.status(200).json({
            success:true,
            message:'Email muvaffaqiyatli tastiqlandi'
        })
    }catch(err){
        res.status(500).json({
            success:false,
            message:err.message
        })
    }
}

const resendOtp=async(req,res)=>{
    try{
        const {email} =req.body

        const result =await pool.query('SELECT * FROM users WHERE email=$1', [email])

        if(result.rows.length===0){
            return res.status(400).json({
                success:false,
                message:'Foydalanuvchi topilmadi '
            })
        }
        
        const user=result.rows[0]
        console.log(user);
        
        if(user.is_verified){
            res.status(400).json({
                success:false,
                message:'Bu email allaqachon tastiqlangan'
            })
        }

        const otp=generateOtp()

        await redis.setex(`otp:${email}`,OTP_TTL,otp)
       
        await sendOtpEmail(email,otp)

    }catch(err){
        res.status(500).json({
            success:false,
            message:err.message
        })
    }
}

export { register, login,verifyOtp ,resendOtp }