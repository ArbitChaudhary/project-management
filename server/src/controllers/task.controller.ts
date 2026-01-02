import type { Request, Response } from "express";
import { prisma } from "../lib/prisma.ts";

export const getTasks = async (req: Request, res: Response) => {
  const { projectId } = req.params;
  try {
    const tasks = await prisma.task.findMany({
      where: {
        projectId: Number(projectId),
      },
      include: {
        author: true,
        assignee: true,
        attachments: true,
        comments: true,
      },
    });
    res.status(200).json(tasks);
  } catch (error) {
    if (error instanceof Error) {
      res.status(500).json({ error: error?.message });
    } else {
      res.status(500).json({ message: "Internal Server Error" });
    }
  }
  try {
    const tasks = await prisma.task.findMany();
    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error", error });
  }
};

export const createTask = async (req: Request, res: Response) => {
  const {
    title,
    description,
    status,
    priority,
    tags,
    startDate,
    dueDate,
    projectId,
    authorUserId,
    assignedUserId,
    points,
  } = req.body;
  try {
    const newTask = await prisma.task.create({
      data: {
        title,
        description,
        status,
        priority,
        tags,
        startDate: new Date(startDate),
        dueDate: new Date(dueDate),
        projectId,
        authorUserId,
        assignedUserId,
        points,
      },
    });
    res.status(201).json(newTask);
  } catch (error) {
    if (error instanceof Error) {
      res
        .status(500)
        .json({ message: "Intenrnal Server Error", error: error?.message });
    } else {
      res.status(500).json({ message: "Internal Server Error" });
    }
  }
};

export const updateTaskStatus = async (req: Request, res: Response) => {
  const { taskId } = req.params;
  const { status } = req.body;
  try {
    const updatedTask = await prisma.task.update({
      where: {
        id: Number(taskId),
      },
      data: {
        status: status,
      },
    });
    res.status(201).json(updatedTask);
  } catch (error) {
    if (error instanceof Error) {
      res.status(500).json({ error: error?.message });
    } else {
      res.status(500).json({ message: "Internal Server Error" });
    }
  }
};
