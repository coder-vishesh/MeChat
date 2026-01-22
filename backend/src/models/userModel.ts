import {model, Schema} from "mongoose"; 
import { IUser } from "../interface/user.interface.js";

const userSchema = new Schema<IUser> ({ 
    firstName: { 
        type: String, 
        required : true, 
        trim: true,

    }, 
    lastName: { 
        type: String, 
        trim: true, 
    }, 
    email: { 
        type: String, 
        required: true, 
        unique: true, 
        trim: true, 

    },
    password: { 
        type: String, 
        required: true, 
        trim: true, 
        select: false
    },
    dob: { 
        type: Date, 
        required: true, 

    }, 
    gender: { 
        type: String,
        enum: ["Male, Female, Other"],
        required: true,
    }

}, { 
    timestamps: true
})


export const User = model<IUser>("User", userSchema);