import { Router } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient()
const router = Router()

router.get('/', async(req, res) => {

    if (!req.userId) return res.status(401).json({error: 'Unauthorized'})
        
    const tasks = await prisma.task.findMany({where: {userId: req.userId}})
    res.status(200).json(tasks)

})

router.post('/', async(req, res) => {
    if (!req.userId) return res.status(401).json({error: 'Unauthorized'})
    if(!req.body.title) return res.status(400).json({error: 'Missing title'})
    if(!req.body.description) return res.status(400).json({error: 'Missing description'})

    try{

        const task = await prisma.task.create({
            data: {
                userId: req.userId,
                title: req.body.title,
                description: req.body.description
            }
        })

        res.status(201).json({task})

    } catch (e) {

        res.status(500).json({error: 'Error while creating the task'})
        console.error(e)
    
    }
})

router.put('/:id', async(req, res) => {
    if (!req.userId) return res.status(401).json({error: 'Unauthorized'})
    
    try{
    
        const currentTask = await prisma.task.findFirst({where: {id: req.params.id}})

        if (!currentTask) return res.status(404).json({error: 'Task not found'})
        if (req.userId !== currentTask.userId && req.userRole === 'user') return res.status(401).json({error: 'Unauthorized'})

        const task = await prisma.task.update({
            where: {
                id: req.params.id
            },
            data: {
                title: req.body.title,
                description: req.body.description
            }
        })

        return res.status(200).json(task)

    } catch(e) {

        console.error(e)
        res.status(500).json({error: "Error while updating the task"})
    
    }
})

router.delete('/:id', async(req, res) => {
    if (!req.userId) return res.status(401).json({error: 'Unauthorized'})

    try{
        const currentTask = await prisma.task.findFirst({where: {id: req.params.id}})

        if (!currentTask) return res.status(404).json({error: "Task not found"})
        if (req.userId !== currentTask.userId && req.userRole === 'user') return res.status(401).json({error: "Unauthorized"})
        
        await prisma.task.delete({where: {id: req.params.id}})
        res.status(200).json({message: "Task deleted"})
    
    } catch(e){
    
        console.error(e)
        res.status(500).json({error: "Error while deleting the task"})

    }
})

export default router   