import type { NextFunction, Request, Response } from "express";
import { prisma } from "../lib/prisma.js";

export const getProjects = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const project = await prisma.project.findMany();
    res.status(200).json({ message: "Successful", project });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};
export const createProject = async (req: Request, res: Response) => {
  const { name, description, startDate, endDate } = req.body;
  try {
    const newProject = await prisma.project.create({
      data: {
        name,
        description,
        startDate,
        endDate,
      },
    });
    return res.status(201).json(newProject);
  } catch (error) {
    return res.status(500).json({ message: "Internal Server Error", error });
  }
};

export const getProject = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const project = await prisma.project.findUnique({
      where: { id: Number(id) },
    });
    res.status(200).json(project);
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error", error });
  }
};
