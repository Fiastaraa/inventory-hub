import { Request, Response, NextFunction } from "express";
import prisma from "../prisma/client";

// ============================================
// CREATE PRODUCT
// ============================================
export const createProduct = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { name, price, stock, userId } = req.body;

    if (
      !name ||
      price === undefined ||
      stock === undefined ||
      userId === undefined
    ) {
      res.status(400).json({
        success: false,
        message: "Name, price, stock, dan userId wajib diisi.",
      });
      return;
    }

    const existingUser = await prisma.user.findUnique({
      where: {
        id: Number(userId),
      },
    });

    if (!existingUser) {
      res.status(404).json({
        success: false,
        message: "User tidak ditemukan.",
      });
      return;
    }

    const product = await prisma.product.create({
      data: {
        name,
        price: Number(price),
        stock: Number(stock),
        userId: Number(userId),
      },
      include: {
        user: true,
      },
    });

    res.status(201).json({
      success: true,
      message: "Product berhasil ditambahkan.",
      data: product,
    });
  } catch (err) {
    next(err);
  }
};

// ============================================
// GET ALL PRODUCTS
// ============================================
export const getProducts = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { search, minPrice, sortBy, order, take, skip } = req.query;

    const products = await prisma.product.findMany({
      where: {
        ...(search && {
          name: {
            contains: String(search),
            mode: "insensitive",
          },
        }),

        ...(minPrice && {
          price: {
            gte: Number(minPrice),
          },
        }),
      },

      include: {
        user: true,
      },

      orderBy: sortBy
        ? {
            [String(sortBy)]: order === "desc" ? "desc" : "asc",
          }
        : {
            createdAt: "desc",
          },

      take: Number(take) || 10,
      skip: Number(skip) || 0,
    });

    const totalData = await prisma.product.count({
      where: {
        ...(search && {
          name: {
            contains: String(search),
            mode: "insensitive",
          },
        }),

        ...(minPrice && {
          price: {
            gte: Number(minPrice),
          },
        }),
      },
    });

    res.status(200).json({
      success: true,
      message: "Berhasil mengambil data product.",
      pagination: {
        take: Number(take) || 10,
        skip: Number(skip) || 0,
        totalData,
      },
      data: products,
    });
  } catch (err) {
    next(err);
  }
};

// ============================================
// GET PRODUCT BY ID
// ============================================
export const getProduct = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const id = Number(req.params.id);

    if (isNaN(id)) {
      res.status(400).json({
        success: false,
        message: "ID harus berupa angka.",
      });
      return;
    }

    const product = await prisma.product.findUnique({
      where: { id },
    });

    if (!product) {
      res.status(404).json({
        success: false,
        message: "Product tidak ditemukan.",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Berhasil mengambil product.",
      data: product,
    });
  } catch (err) {
    next(err);
  }
};

// ============================================
// UPDATE PRODUCT
// ============================================
export const updateProduct = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const id = Number(req.params.id);

    if (isNaN(id)) {
      res.status(400).json({
        success: false,
        message: "ID harus berupa angka.",
      });
      return;
    }

    const { name, price, stock, userId } = req.body;

    if (!name || price === undefined || stock === undefined) {
      res.status(400).json({
        success: false,
        message: "Name, price, dan stock wajib diisi.",
      });
      return;
    }

    const existingProduct = await prisma.product.findUnique({
      where: { id },
    });

    if (!existingProduct) {
      res.status(404).json({
        success: false,
        message: "Product tidak ditemukan.",
      });
      return;
    }

    const product = await prisma.product.update({
      where: { id },
      data: {
        name,
        price: Number(price),
        stock: Number(stock),
        userId: Number(userId),
      },
    });

    res.status(200).json({
      success: true,
      message: "Product berhasil diperbarui.",
      data: product,
    });
  } catch (err) {
    next(err);
  }
};

// ============================================
// DELETE PRODUCT
// ============================================
export const deleteProduct = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const id = Number(req.params.id);

    if (isNaN(id)) {
      res.status(400).json({
        success: false,
        message: "ID harus berupa angka.",
      });
      return;
    }

    const existingProduct = await prisma.product.findUnique({
      where: { id },
    });

    if (!existingProduct) {
      res.status(404).json({
        success: false,
        message: "Product tidak ditemukan.",
      });
      return;
    }

    await prisma.product.delete({
      where: { id },
    });

    res.status(200).json({
      success: true,
      message: "Product berhasil dihapus.",
    });
  } catch (err) {
    next(err);
  }
};