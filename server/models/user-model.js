import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
    avatar: {
        type: String
    },

    fullname: {
        type: String,
        required: [true, "Please provide fullname!"]
    },

    email: {
        type: String,
        required: [true, "Please provide an email!"],
        unique: [true, "Email already exists!"]
    },

    password: {
        type: String,
        required: [true, "Please provide password!"],
        unique: false
    },

    createdAt: {
        type: Date,
        default: Date.now
    },
})

const User = mongoose.model('User', UserSchema)

export default User