import type { TopicModule } from "./types";

/**
 * Yozib bo'lingan mavzular ro'yxati, curriculum tartibida.
 * Kalit — slug ("1.1" -> "1-1"), qiymat — lazy import. Yangi dars = bitta yangi qator:
 *   "1-1": () => import("./topics/1-1"),
 */
export const registry: Record<string, () => Promise<TopicModule>> = {
  "1-1": () => import("./topics/1-1"),
  "1-2": () => import("./topics/1-2"),
  "1-3": () => import("./topics/1-3"),
  "1-4": () => import("./topics/1-4"),
  "1-5": () => import("./topics/1-5"),
  "1-6": () => import("./topics/1-6"),
  "1-7": () => import("./topics/1-7"),
  "1-8": () => import("./topics/1-8"),
  "1-9": () => import("./topics/1-9"),
  "1-10": () => import("./topics/1-10"),
  "1-11": () => import("./topics/1-11"),
  "1-12": () => import("./topics/1-12"),
  "1-13": () => import("./topics/1-13"),
  "1-14": () => import("./topics/1-14"),
  "1-15": () => import("./topics/1-15"),
  "1-16": () => import("./topics/1-16"),
  "1-17": () => import("./topics/1-17"),
  "1-18": () => import("./topics/1-18"),
  "1-19": () => import("./topics/1-19"),
  "2-1": () => import("./topics/2-1"),
  "2-2": () => import("./topics/2-2"),
  "2-3": () => import("./topics/2-3"),
  "2-4": () => import("./topics/2-4"),
  "2-5": () => import("./topics/2-5"),
  "2-6": () => import("./topics/2-6"),
  "2-7": () => import("./topics/2-7"),
  "2-8": () => import("./topics/2-8"),
  "2-9": () => import("./topics/2-9"),
  "2-10": () => import("./topics/2-10"),
  "2-11": () => import("./topics/2-11"),
  "2-12": () => import("./topics/2-12"),
  "2-13": () => import("./topics/2-13"),
  "2-14": () => import("./topics/2-14"),
  "2-15": () => import("./topics/2-15"),
  "2-16": () => import("./topics/2-16"),
  "2-17": () => import("./topics/2-17"),
  "2-18": () => import("./topics/2-18"),
  "2-19": () => import("./topics/2-19"),
  "3-1": () => import("./topics/3-1"),
  "3-2": () => import("./topics/3-2"),
};

export const isWritten = (slug: string) => slug in registry;
export const writtenSlugs = () => Object.keys(registry);
