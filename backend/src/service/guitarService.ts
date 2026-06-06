import { getAllGuitars } from "../repository/guitarRepository.js";

export const getAllGuitarsService = async () => {
  try {
    const guitars = await getAllGuitars();
    return guitars;
  } catch (error) {
    console.error("cannot see all guitars", error);
    throw error;
  }
};
