import express, {Request, Response} from "express"; 
import mongoose from "mongoose";
import { config } from "../utils/env.js";

export function connectToDatabase() : Promise<void>{ 
    return mongoose.connect(`mongodb://127.0.0.1:27017/${config.databaseName}`)
    .then(()=> console.log(`SUCCESSFULLY CONNECTED TO THE DATABASE ${config.databaseName}`))
    .catch((err)=>{ 
        console.error(err)
        process.exit(1)
    })
}