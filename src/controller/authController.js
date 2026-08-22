import response from "../utils/responseHandler.js";
import User from "../model/UserModel.js";
import generateToken from "../utils/tokenGenerator.js";
const register = async (req, res) => {
  const { username, email, password } = req.body;
  //check whether all details are provided.
  if (!username || !email || !password) {
    return response(
      res,
      400,
      "Bad request provide all the details specified",
      null,
    );
  }

  //if user already exists
  const user = await User.findOne({ email });

  if (user) {
    return response(res, 409, 409, "User already exists", null);
  }

  //if no user exits.

  const newUser = new User({ username, email, password });
  await newUser.save();
  return response(res, 201, "User created successfully", newUser);
};

const login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return response(
      res,
      400,
      "Bad request provide all the details specified",
      null,
    );
  }

  //check if user exits or not

  const user = await User.findOne({ email });

  if (!user) {
    return response(
      res,
      404,
      "User is not registerd with us.Kindly Register First",
      null,
    );
  }
  if (user.password !== password) {
    return response(res, 401, "pasword incorrect", null);
  }
  const token = await generateToken(user);
  user.isVerified = true;
  await user.save();
  res.cookie("token", token, {
    httpOnly: true,
    secure: true,
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  return response(res, 200, "User loggedIn successfully", user);
};

const logout = async (req, res) => {
  const user = req.user;

  if (!user) {
    return response(res, 404, "User not found", null);
  }

  try {
    const existingUser = await User.findById(user._id);

  res.clearCookie("token", {
    httpOnly: true,
    secure: true,
    maxAge: 0,
  });

  return response(res,200,"Logout successful",null);
  } catch (error) {
    console.error(error);
    return response(res,500,"Internal Server Error",null);
  }
};

export { register, login, logout };
