import { Response } from "express";
import { Task } from "../models/Task";
import { AuthRequest } from "../middleware/auth";
import { Types } from "mongoose";

export const createTask = async (req: AuthRequest, res: Response) => {
  const { title, description } = req.body;
  if (!title) return res.status(400).json({ message: "Title is required" });

  const task = new Task({ title, description, user: req.userId });
  await task.save();
  res.status(201).json(task);
};

export const getTasks = async (req: AuthRequest, res: Response) => {
  const tasks = await Task.find({ user: req.userId }).sort({ createdAt: -1 });
  res.json(tasks);
};

export const getTask = async (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  if (!Types.ObjectId.isValid(id))
    return res.status(400).json({ message: "Invalid ID" });
  const task = await Task.findOne({ _id: id, user: req.userId });
  if (!task) return res.status(404).json({ message: "Task not found" });
  res.json(task);
};

export const updateTask = async (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const updates = req.body;
  if (!Types.ObjectId.isValid(id))
    return res.status(400).json({ message: "Invalid ID" });

  const task = await Task.findOneAndUpdate(
    { _id: id, user: req.userId },
    updates,
    { new: true }
  );
  if (!task) return res.status(404).json({ message: "Task not found" });
  res.json(task);
};

export const deleteTask = async (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  if (!Types.ObjectId.isValid(id))
    return res.status(400).json({ message: "Invalid ID" });

  const task = await Task.findOneAndDelete({ _id: id, user: req.userId });
  if (!task) return res.status(404).json({ message: "Task not found" });
  res.json({ message: "Task deleted" });
};

export const toggleStatus = async (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  if (!Types.ObjectId.isValid(id))
    return res.status(400).json({ message: "Invalid ID" });

  const task = await Task.findOne({ _id: id, user: req.userId });
  if (!task) return res.status(404).json({ message: "Task not found" });

  task.completed = !task.completed;
  await task.save();
  res.json(task);
};
