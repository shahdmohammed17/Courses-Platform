import User from "./user.model.js";

export const getAllUsersService = async () => {
  const users = await User.find().select("-password");

  return {
    results: users.length,
    users,
  };
};

export const getUserByIdService = async (id) => {
  const user = await User.findById(id).select("-password");

  if (!user) {
    throw new Error("User not found");
  }

  return user;
};

export const banUserService = async (id) => {
  const user = await User.findById(id);

  if (!user) {
    throw new Error("User not found");
  }

  user.isActive = false;
  await user.save();

  return {
    message: "User banned successfully",
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      isActive: user.isActive,
    },
  };
};

export const unbanUserService = async (id) => {
  const user = await User.findById(id);

  if (!user) {
    throw new Error("User not found");
  }

  user.isActive = true;
  await user.save();

  return {
    message: "User unbanned successfully",
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      isActive: user.isActive,
    },
  };
};

export const deleteUserService = async (id, currentAdminId) => {
  const user = await User.findById(id);

  if (!user) {
    throw new Error("User not found");
  }

  if (user._id.toString() === currentAdminId.toString()) {
    throw new Error("Admin cannot delete نفسه");
  }

  await user.deleteOne();

  return {
    message: "User deleted successfully",
  };
};