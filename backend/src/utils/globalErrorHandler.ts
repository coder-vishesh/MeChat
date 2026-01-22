
import {Request, Response, NextFunction} from "express";
import { ApiError } from "./ApiError.js";
import { ApiResponse } from "./successResponse.js";

export const globalErrorHandler = (err: Error, req: Request, res: Response, next: NextFunction)=> {
    let statusCode = 500; 
    let message = "Something went wrong"; 
    

    if(err instanceof ApiError) { 
        statusCode = err.statusCode; 
        message = err.message
    }

    res.status(statusCode).json(new ApiResponse(statusCode, message))

}