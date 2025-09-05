import jwt from 'jsonwebtoken'
import User from '../models/user-model.js'

export async function authMiddleware(req, res, next) {
    try {
        const headers = req.headers
        const token = headers.authorization.split(' ')[1]
    
        const decoded = jwt.decode(token)

        const user = await User.findById(decoded.userId, {password: 0, __v: 0})
        
        req.user = user

        next()
    }
    catch(e) {
        return res.json({
            message: 'Invalid token',
            error: true
        })
    }
}