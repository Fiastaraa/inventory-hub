import { Request, Response, NextFunction } from "express";
import prisma from "../prisma/client";

// =========================
// CREATE USER
// =========================
export const createUser = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { name, email } = req.body;

    if (!name || !email) {
      res.status(400).json({
        success: false,
        message: "Name dan email wajib diisi.",
      });
      return;
    }

    const existingUser = await prisma.user.findUnique({
      where: {
        email,
      },
    });

    if (existingUser) {
      res.status(400).json({
        success: false,
        message: "Email sudah digunakan.",
      });
      return;
    }

    const user = await prisma.user.create({
      data: {
        name,
        email,
      },
    });

    res.status(201).json({
      success: true,
      message: "User berhasil dibuat.",
      data: user,
    });
    } catch (err) {
      next(err);

  }
};

// =========================
// GET USERS
// =========================
export const getUsers = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> =>  {
  try {
    const users = await prisma.user.findMany({
      include: {
        products: true,
      },
    });

    res.status(200).json({
      success: true,
      data: users,
    });
  } catch (err) {
    next(err);
  }
};

export const profile = async (
  req: Request,
  res: Response
) => {

    res.json({
        success:true,
        data:req.user
    });

};