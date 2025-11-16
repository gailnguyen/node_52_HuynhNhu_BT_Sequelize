import { responseError } from "./response.helper.js";
import { statusCodes } from "./status-code.helper.js";

export const appError = (err, req, res, next) => {
  console.log("check err", err);
  const resError = responseError(err.message, err.code, err.stack);
  res.status(resError.statusCode).json(resError);
};
