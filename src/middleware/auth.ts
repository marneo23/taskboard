import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

declare global {
    namespace Express {
        interface Request{
                userId?: string
                userRole?: string
        }
    }
}

export function authMiddleware(req: Request, res: Response, next: NextFunction){
    const token = req.headers.authorization?.split(' ')[1]
    if (!token){
        return res.status(401).json({error: 'Invalid Token'})
    } 

    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET!) as {userId: string, userRole: string}
        req.userId = payload.userId
        req.userRole = payload.userRole
        next()
        } catch (Error){
            return res.status(401).json({error: 'Invalid Token'})
        }
}

