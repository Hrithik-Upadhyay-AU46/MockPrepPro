"use client";

import { useEffect, useState } from "react";

export const useDevice = () => {
  const [device, setDevice] = useState<"mobile" | "desktop" | null>(null);

  useEffect(() => {
    const updateDevice = () => {
      if (window.innerWidth >= 1024) {
        setDevice("desktop");
      } else {
        setDevice("mobile");
      }
    };

    updateDevice();
    window.addEventListener("resize", updateDevice);

    return () => window.removeEventListener("resize", updateDevice);
  }, []);

  return device;
};