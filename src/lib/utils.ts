import { twMerge } from "tailwind-merge";
import clsx, { type ClassArray } from "clsx";

export const cn = function (...className: ClassArray) {
  return twMerge(clsx(className));
};
