import { createContext, useContext } from "react";
export type Platform = "ios" | "android";
export const PlatformContext = createContext<Platform>("ios");
export const usePlatform = () => useContext(PlatformContext);
