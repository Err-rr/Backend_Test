import mongoose, { Schema } from "mongoose";

const userSchema = new Schema(
    {
        username:{
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            minLength: 3,
            maxLength: 30
        },

        password:{
            type: String,
            required: true,
            minLength: 6,
            maxLength: 50

        },

        email:{
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        }
    },

    {
        timestamps: true // get the timestamps of when the user was created and updated
    }
)

export const User = mongoose.model("User", userSchema);
