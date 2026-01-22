import express , { Request, Response, NextFunction } from 'express';
import {config} from "./utils/env.js";
import route from "./routes/index.js"
import { globalErrorHandler } from './utils/globalErrorHandler.js';
import { connectToDatabase } from './config/db.config.js';
import cors from "cors";


const app = express();



app.use(cors({ 
    origin : process.env.origin, 
    credentials : true,
    
})); 

app.get("/", route);


app.use(globalErrorHandler); 

(async ()=> { 
    try { 
        await connectToDatabase(); 
        app.listen(config.port, ()=> { 
            console.log(`SERVER IS RUNNING ON PORT ${config.port}`);
        })
    }catch(err) { 
        console.error(err); 
        process.exit(1);
    }
})();

