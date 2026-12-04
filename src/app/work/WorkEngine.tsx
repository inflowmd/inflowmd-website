"use client";

import { useEffect } from "react";
import { startWork } from "./engine";

// Adds tilt and the case view once the server-rendered markup is on screen.
export default function WorkEngine() {
  useEffect(() => startWork(), []);
  return null;
}
