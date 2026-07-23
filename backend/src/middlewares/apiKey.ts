import { Request, Response, NextFunction } from "express";

export const apiKey = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const key = req.headers["x-api-key"];

  if (key !== "DW66") {
    const err: any = new Error("Invalid API Key");
    err.status = 401;

    return next(err);
  }

  next();
};