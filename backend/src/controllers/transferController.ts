import { Request, Response, NextFunction } from "express";
import prisma from "../prisma/client";
import { transferSchema } from "../validations/transferValidation";

export const transfer = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    // Validasi request
    const data = transferSchema.parse(req.body);

    const { senderId, receiverId, amount } = data;

    // Sender tidak boleh transfer ke dirinya sendiri
    if (senderId === receiverId) {
      const err: any = new Error(
        "Sender tidak boleh transfer ke dirinya sendiri"
      );
      err.status = 400;
      throw err;
    }

    // Cek sender
    const sender = await prisma.user.findUnique({
      where: {
        id: senderId,
      },
    });

    if (!sender) {
      const err: any = new Error("Sender tidak ditemukan");
      err.status = 404;
      throw err;
    }

    // Cek receiver
    const receiver = await prisma.user.findUnique({
      where: {
        id: receiverId,
      },
    });

    if (!receiver) {
      const err: any = new Error("Receiver tidak ditemukan");
      err.status = 404;
      throw err;
    }

    // Cek saldo point
    if (sender.points < amount) {
      const err: any = new Error("Point tidak cukup");
      err.status = 400;
      throw err;
    }

    // Transaction
    await prisma.$transaction([
      prisma.user.update({
        where: {
          id: senderId,
        },
        data: {
          points: {
            decrement: amount,
          },
        },
      }),

      prisma.user.update({
        where: {
          id: receiverId,
        },
        data: {
          points: {
            increment: amount,
          },
        },
      }),
    ]);

    res.status(200).json({
      success: true,
      message: "Transfer berhasil",
    });
  } catch (err) {
    next(err);
  }
};