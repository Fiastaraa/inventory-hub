import { Request, Response, NextFunction } from "express";

export const authorization = (
    req:Request,
    res:Response,
    next:NextFunction
)=>{

    if(req.user?.role !== "ADMIN"){

        return res.status(403).json({
            success:false,
            message:"Hanya ADMIN yang dapat mengakses endpoint ini"
        });

    }

    next();

}