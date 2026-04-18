import {
  banUserService,
  deleteUserService,
  getAllUsersService,
  getUserByIdService,
  unbanUserService,
} from "./user.service.js";

export const getAllUsers = async (req, res, next) => {
  try {
    const result = await getAllUsersService();
    return res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

export const getUserById = async (req, res, next) => {
  try {
    const result = await getUserByIdService(req.params.id);
    return res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

export const banUser = async (req, res, next) => {
  try {
    const result = await banUserService(req.params.id);
    return res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

export const unbanUser = async (req, res, next) => {
  try {
    const result = await unbanUserService(req.params.id);
    return res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

export const deleteUser = async (req, res, next) => {
  try {
    const result = await deleteUserService(req.params.id, req.user._id);
    return res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};