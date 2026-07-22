import { Request, Response, NextFunction } from "express";
import prisma from "../prisma/client";
import { transferSchema } from "../validations/transferValidation";

export const transfer = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {

  try {

    console.log(req.body);

    const data = transferSchema.parse(req.body);

    const { senderId, receiverId, amount } = data;

    if (senderId === receiverId) {
      const err: any = new Error("Sender tidak ditemukan");
        err.status = 404;
        throw err;
    }

    const sender = await prisma.user.findUnique({
      where: { id: senderId },
    });

    const receiver = await prisma.user.findUnique({
      where: { id: receiverId },
    });

    if (!sender) throw new Error("Sender tidak ditemukan");

    if (!receiver) throw new Error("Receiver tidak ditemukan");

    if (sender.points < amount) {
      const err: any = new Error("Point tidak cukup");
        err.status = 400;
        throw err;
    }

    await prisma.$transaction([

      prisma.user.update({

        where: { id: senderId },

        data: {
          points: {
            decrement: amount,
          },
        },

      }),

      prisma.user.update({

        where: { id: receiverId },

        data: {
          points: {
            increment: amount,
          },
        },

      }),

    ]);

    res.json({

      success: true,

      message: "Transfer berhasil",

    });

  } catch (err) {

    next(err);

  }

};