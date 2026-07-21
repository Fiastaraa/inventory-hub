import { Request, Response } from "express";

export const hello = (
  req: Request,
  res: Response
): void => {
  res.send("Hello Express TypeScript");
};

export const profile = (
  req: Request,
  res: Response
): void => {
  const { name } = req.params;

  res.json({
    message: `Halo ${name}`
  });
};

export const login = (
  req: Request,
  res: Response
): void => {
  const { email, password } = req.body;

  res.json({
    email,
    password,
    message: "Login berhasil"
  });
};