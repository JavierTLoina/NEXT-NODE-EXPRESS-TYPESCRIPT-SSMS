import type { Request, Response } from "express";
import * as guitarService from "../service/guitarService.js";

export const getGuitarsController = async (req: Request, res: Response) => {
  try {
    const guitars = await guitarService.getAllGuitarsService();

    res.status(200).json(guitars);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Todavia toy danado",
      error,
    });
  }
};
