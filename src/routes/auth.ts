import { Router } from 'express'
import { PrismaClient } from '@prisma/client'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()
const router = Router()

router.post('/register', async(req, res)=> {
    const name = req.body.name
    const password = req.body.password
    const passwordHash = await bcrypt.hash(password, 10)

    const user = await prisma.user.create({data: {name, passwordHash}})

    res.status(201).json({name: user.name, id: user.id})
})

router.post('/login', async(req, res) => {
    const name = req.body.name
    const password = req.body.password

    
    const user = await prisma.user.findFirst({where: { name } })
    if (!user){
        res.status(401).json({error: 'Invalid Credentials'})
    } else {
        const passwordIsCorrect = await bcrypt.compare(password, user.passwordHash)
        if(!passwordIsCorrect){
            res.status(401).json({error: 'Invalid Credentials'})
        } else {
            const token = jwt.sign({userId: user.id, userRole: user.role}, process.env.JWT_SECRET!, {expiresIn: '7d'})
            res.json({token})
        }
    }
})


export default router