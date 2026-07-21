import { Request, Response } from "express";
import prisma from "../prisma/client";

// CREATE PRODUCT
export const createProduct = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { name, price, stock, category } = req.body;

    // Validasi body
    if (!name || price === undefined || stock === undefined) {
      res.status(400).json({
        success: false,
        message: "Name, price, dan stock wajib diisi.",
      });
      return;
    }

    const product = await prisma.product.create({
      data: {
        name,
        price: Number(price),
        stock: Number(stock),
        category,
      },
    });

    res.status(201).json({
      success: true,
      message: "Product berhasil ditambahkan.",
      data: product,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// GET ALL PRODUCTS
export const getProducts = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    // ===========================
    // Query Parameter
    // ===========================
    const { category, search } = req.query;

    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;

    const skip = (page - 1) * limit;

    // ===========================
    // Ambil Data
    // ===========================
    const products = await prisma.product.findMany({
      where: {
        ...(category && {
          category: String(category),
        }),

        ...(search && {
          name: {
            contains: String(search),
            mode: "insensitive",
          },
        }),
      },

      orderBy: {
        createdAt: "desc",
      },

      skip,

      take: limit,
    });

    // ===========================
    // Hitung Total Data
    // ===========================
    const totalData = await prisma.product.count({
      where: {
        ...(category && {
          category: String(category),
        }),

        ...(search && {
          name: {
            contains: String(search),
            mode: "insensitive",
          },
        }),
      },
    });

    // ===========================
    // Response
    // ===========================
    res.status(200).json({
      success: true,
      message: "Berhasil mengambil data product.",

      pagination: {
        currentPage: page,
        limit,
        totalData,
        totalPage: Math.ceil(totalData / limit),
      },

      data: products,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// GET PRODUCT BY ID
export const getProduct = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const id = Number(req.params.id);

    // Validasi ID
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

    // Data tidak ditemukan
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
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// UPDATE PRODUCT
export const updateProduct = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const id = Number(req.params.id);

    // Validasi ID
    if (isNaN(id)) {
      res.status(400).json({
        success: false,
        message: "ID harus berupa angka.",
      });
      return;
    }

    const { name, price, stock, category } = req.body;

    // Validasi body
    if (!name || price === undefined || stock === undefined) {
      res.status(400).json({
        success: false,
        message: "Name, price, dan stock wajib diisi.",
      });
      return;
    }

    // Cek data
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
        category,
      },
    });

    res.status(200).json({
      success: true,
      message: "Product berhasil diperbarui.",
      data: product,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// DELETE PRODUCT
export const deleteProduct = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const id = Number(req.params.id);

    // Validasi ID
    if (isNaN(id)) {
      res.status(400).json({
        success: false,
        message: "ID harus berupa angka.",
      });
      return;
    }

    // Cek data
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
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};