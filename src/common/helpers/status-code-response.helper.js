import { statusCodes } from "./status-code.helper.js";

export class BadRequestException extends Error {
  constructor(message = "BadRequestException") {
    super(message);
    this.code = statusCodes.BAD_REQUEST;
  }
}
