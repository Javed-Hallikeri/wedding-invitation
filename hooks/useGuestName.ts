"use client";
import { useEffect, useState } from "react";
import { sanitizeGuest } from "@/lib/utils";
export function useGuestName() {
  const [name, setName] = useState("Guest");
  useEffect(() => { setName(sanitizeGuest(new URLSearchParams(window.location.search).get("to"))); }, []);
  return name;
}
