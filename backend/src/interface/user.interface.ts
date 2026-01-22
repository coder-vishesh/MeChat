import {Document} from "mongoose";

type Gender = "Male" | "Female" | "Other";

export interface IUser extends Document { 
    firstName : string,
    lastName?: string, 
    email: string, 
    password: string, 
    gender: Gender, 
    dob: Date
}
