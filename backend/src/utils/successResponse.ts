import {Response} from "express";

export class ApiResponse<T> { 
    success: boolean; 
    message: string; 
    data?: T;

    constructor(statusCode: number, message: string, data?: T) { 
        this.success = statusCode < 400; 
        this.message = message; 
        if(data) this.data = data; 

    }
}

export const successResponse = <T>(res: Response, statusCode:number = 200 , message: string, data?: T) =>{ 
    return res.status(statusCode).json(new ApiResponse(statusCode, message, data))
}

