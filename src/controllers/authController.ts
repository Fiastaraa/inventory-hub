import { Request, Response, NextFunction } from "express";
import prisma from "../prisma/client";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const register = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
    
  try {
    const { name, email, password, role } = req.body;

    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Email sudah digunakan",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role,
        profilePicture: req.file
          ? `uploads/${req.file.filename}`
          : null,
      },
    });

    res.status(201).json({
      success: true,
      message: "Register berhasil",
      data: user,
    });
  } catch (err) {
    next(err);
  }
};


export const login = async (
  req: Request,
  res: Response,
  next: NextFunction

  
) => {
    
    console.log("AUTH CONTROLLER LOGIN DIPANGGIL");

  try {

    const { email, password } = req.body;

    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Email tidak ditemukan",
      });
    }

    const match = await bcrypt.compare(
      password,
      user.password
    );

    if (!match) {
      return res.status(401).json({
        success: false,
        message: "Password salah",
      });
    }

    console.log("JWT_SECRET =", process.env.JWT_SECRET);
    console.log("USER =", user);

    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        role: user.role,
      },
      process.env.JWT_SECRET as string,
      {
        expiresIn: "1d",
      }
    );

    res.json({
      success: true,
      token,
    });

  } catch (err) {
    next(err);
  }
};