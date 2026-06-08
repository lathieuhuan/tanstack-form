import type { CustomTypeOptions, FlatNamespace, ParseKeys } from "i18next";
import type { $ZodIssue, $ZodIssueBase } from "zod/v4/core";

import { DEFAULT_ERROR, ERRORS } from "@/constants/errors";
import { isObject } from "./object";

type FieldErrorOptions = Partial<Omit<$ZodIssueBase, "message">>;

export const fieldError = (message: string, options: FieldErrorOptions = {}): $ZodIssueBase => {
  return {
    message,
    ...options,
    path: options.path || [],
  };
};

type ErrorRecord<T extends FlatNamespace> = CustomTypeOptions["resources"][T] extends {
  ERRORS: infer E;
}
  ? E
  : never;

export const fieldErrorMaker =
  <NS extends FlatNamespace>(ns: NS) =>
  (message: string & keyof ErrorRecord<NS>) => {
    return fieldError(`${ns}:ERRORS.${message}`);
  };

type ErrorMeta = {
  defaultValue?: string;
  [key: string]: unknown;
};

export function customZodMessage(message: string, meta: ErrorMeta = {}): string {
  return JSON.stringify({
    meta,
    message,
  });
}

type ParseErrorMessageResult = {
  message: ParseKeys<FlatNamespace[]>;
  /** meta is present for custom zod error message */
  meta?: ErrorMeta;
};

export function parseErrorMessage(errorMsg: string): ParseErrorMessageResult {
  try {
    const { meta, message } = JSON.parse(errorMsg);

    if (typeof message !== "string" || !isObject(meta)) {
      throw new Error("Invalid error");
    }

    return {
      message: message as ParseKeys<FlatNamespace[]>,
      meta,
    };
  } catch {
    return {
      message: errorMsg as ParseKeys<FlatNamespace[]>,
    };
  }
}

export function isZodIssue(error: unknown): error is $ZodIssue {
  return isObject(error) && "code" in error && "message" in error && "path" in error;
}

export function parseZodIssue(issue: $ZodIssue): ParseErrorMessageResult {
  switch (issue.code) {
    case "too_small":
      switch (issue.origin) {
        case "string":
          if (issue.minimum === 1) {
            return {
              message: ERRORS.REQUIRED,
            };
          }
          return {
            message: ERRORS.STRING_TOO_SHORT,
            meta: {
              minimum: issue.minimum,
            },
          };
        case "number":
          return {
            message: ERRORS.NUMBER_TOO_SMALL,
            meta: {
              minimum: issue.minimum,
            },
          };
        case "array":
          return {
            message: ERRORS.LIST_TOO_SMALL,
            meta: {
              minimum: issue.minimum,
            },
          };
        default:
          return {
            message: DEFAULT_ERROR,
          };
      }
    case "invalid_type":
      switch (issue.expected) {
        case "number":
          return {
            message: ERRORS.REQUIRED_NUMBER,
          };
        default:
          return {
            message: DEFAULT_ERROR,
          };
      }
    default:
      return {
        message: DEFAULT_ERROR,
      };
  }
}

type ParseErrorResult = ParseErrorMessageResult & {
  issue?: $ZodIssue;
};

export function parseError(error: unknown): ParseErrorResult {
  const issue = isZodIssue(error) ? error : undefined;
  const errorMsg = issue !== undefined ? issue.message : error;

  if (typeof errorMsg === "string") {
    const { meta, message } = parseErrorMessage(errorMsg);

    if (meta !== undefined) {
      return {
        message,
        meta,
        issue,
      };
    }

    if (issue === undefined) {
      return {
        message,
      };
    }

    return {
      ...parseZodIssue(issue),
      issue,
    };
  }

  return {
    message: DEFAULT_ERROR,
  };
}
