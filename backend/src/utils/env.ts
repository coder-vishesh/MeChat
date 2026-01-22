import dotenv from "dotenv"; 
dotenv.config(); 

export const config = { 
    port : process.env.PORT || 5000,
    env : parseInt(process.env.NODE_ENV || "developmenet"),
    databaseName: process.env.DB_NAME,
}

const requiredEnvVars : string[] = ["PORT", "NODE_ENV", "DB_NAME"]; 


requiredEnvVars.forEach((env)=> { 
    if(!process.env[env]) { 
        throw new Error(`Missing required environment variable ${env}`)
    }
})
