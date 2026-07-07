import { ERRORS } from "@/constants/errors";
import { z, ZodEnum } from "zod";

z.config({
  customError: (issue) => {
    if (issue.code === "invalid_value") {
      if (issue.inst instanceof ZodEnum && (issue.input == null || issue.input === "")) {
        return {
          message: ERRORS.REQUIRED,
        };
      }
    }
  },
});
