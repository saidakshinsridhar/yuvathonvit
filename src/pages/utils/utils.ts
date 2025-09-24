// src/utils/utils.ts
import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Add this new function
export const createPageUrl = (page: string) => {
  return `/${page.toLowerCase()}`;
};