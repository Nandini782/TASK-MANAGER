import express from "express"
import {createTask,getTasks,deleteTask,updateTask,toggleTask} from "../controllers/taskController"
import {authMiddleware} from "../middleware/authMiddleware"

const router = express.Router()

router.post("/",authMiddleware,createTask)
router.get("/",authMiddleware,getTasks)
router.delete("/:id",authMiddleware,deleteTask)
router.patch("/:id",authMiddleware,updateTask)
router.patch("/:id/toggle",authMiddleware,toggleTask)
export default router