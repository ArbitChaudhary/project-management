import type { Request, Response } from "express";
import { prisma } from "../lib/prisma.ts";

export const getTeams = async (req: Request, res: Response) => {
  try {
    const teams = await prisma.team.findMany();
    const teamsWithUsername = await Promise.all(
      teams.map(async (team) => {
        const productOwner = await prisma.user.findUnique({
          where: { userId: team.productOwnerUserId! },
          select: { username: true },
        });
        const projectManager = await prisma.user.findUnique({
          where: { userId: team.projectOwnerUserId! },
          select: { username: true },
        });
        return {
          ...team,
          productOwnerUsername: productOwner?.username,
          projectManagerUsername: projectManager?.username,
        };
      })
    );
    res.status(200).json(teamsWithUsername);
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error", error });
  }
};
