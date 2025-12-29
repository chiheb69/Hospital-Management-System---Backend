import mongoose from "mongoose";
import validator from "validator";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const userSchema = new mongoose.Schema({
  firstname: {
    type: String,
    required: [true, "Firstname is required!"],
    minlength: [2, "Firstname must consist 2 characters!"],
  },
  lastname: {
    type: String,
    required: [true, "Lastname is required!"],
    minlength: [2, "Lastname must consist 2 characters!"],
  },
  email: {
    type: String,
    required: [true, "Email is required!"],
    unique: true, 
    validate: [validator.isEmail, "Please provide a valid Email!"],
  },
  number: {
    type: String,
    required: [true, "Number is required!"],
    minlength: [8, "Number must consist of exactly 8 characters!"],
    maxlength: [8, "Number must consist of exactly 8 characters!"],
  },
  age: {
    type: Number,
    required: [true, "Age is required!"],
    min: [1, "Age must be greater than 0"],
    max: [125, "Please enter a valid age!"],
  },
  gender: {
    type: String,
    required: [true, "Gender is required!"],
    enum: ["Male", "Female"],
  },
  password: {
    type: String,
    required: [true, "Password is required!"],
    minlength: [8, "Password must consist of at least 8 characters!"],
    select: false, 
  },
  type: {
    type: String,
    enum: ["Patient", "Admin", "Doctor"],
    default: "User",
  },
  doctorDepartment: {
    type: String,
  },

});

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) {
    next();
  }
  const salt = await bcrypt.genSalt(10); 
  this.password = await bcrypt.hash(this.password, salt); 
  next();
});

userSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

userSchema.methods.generateAuthToken = function () {
  return jwt.sign({ _id: this._id }, process.env.JWT_SECRET_KEY, {
    expiresIn: "24h", 
  });
};

export const User = mongoose.model("users", userSchema);