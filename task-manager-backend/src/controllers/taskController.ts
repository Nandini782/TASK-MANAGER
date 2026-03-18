import { prisma } from "../prisma/client"


export const createTask = async (req:any,res:any)=>{
 const {title,description} = req.body

 const task = await prisma.task.create({
  data:{
   title,
   description,
   userId:req.user.userId
  }
 })

 res.json(task)
}

export const getTasks = async (req:any,res:any)=>{

 const tasks = await prisma.task.findMany({
  where:{userId:req.user.userId}
 })

 res.json(tasks)
}

export const deleteTask = async (req:any,res:any)=>{

 const id = Number(req.params.id)

 await prisma.task.delete({
  where:{id}
 })

 res.json({message:"Deleted"})
}

export const updateTask = async (req:any,res:any)=>{
 const id = Number(req.params.id)
 const {title,description} = req.body

 const task = await prisma.task.update({
  where:{id},
  data:{
   title,
   description
  }
 })

 res.json(task)
}

export const toggleTask = async (req:any,res:any)=>{
 const id = Number(req.params.id)

 const task = await prisma.task.findUnique({
  where:{id}
 })

 const updated = await prisma.task.update({
  where:{id},
  data:{
   completed: !task?.completed
  }
 })

 res.json(updated)
}