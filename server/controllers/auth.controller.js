import User from "../models/user-model.js"
import bcrypt from 'bcrypt'
import dotenv from "dotenv"
import jwt from 'jsonwebtoken'

dotenv.configDotenv()

const saltRounds = 10

async function getUserByEmail(email) {
    const user = await User.findOne({ email });
    return user
}

export async function signup(req, res) {
    const { avatar, fullname, email, password } = req.body

    if (await getUserByEmail(email)) return res.json({ message: 'Email already exists', error: true })

    const user = new User()
    user.fullname = fullname
    user.email = email
    user.avatar = avatar

    const hashedPassword = await bcrypt.hash(password, saltRounds)
    user.password = hashedPassword
    user.save()

    return res.json({ message: 'Signup successful!', success: true })
}

export async function login(req, res) {
    const { email, password } = req.body

    const user = await getUserByEmail(email)

    if (!user) {
        return res.json({ message: 'Incorrect credentials!', error: true })
    }

    const passwordMatched = await bcrypt.compare(password, user.password)
    if (!passwordMatched) {
        return res.json({ message: 'Incorrect credentials!', error: true })
    }

    const userId = user._id.toHexString()
    const token = jwt.sign({ userId }, process.env.SECRET_KEY, {
        expiresIn: '7d'
    })

    return res.json({
        message: 'Login successful!', success: true, token, user: {
            _id: user._id,
            createdAt: user.createdAt,
            fullname: user.fullname,
            email: user.email,
            avatar: user.avatar
        }
    })
}


export async function getUser(req, res) {
    return res.json({
        message: 'User authenticated',
        success: true,
        user: req.user
    })
}