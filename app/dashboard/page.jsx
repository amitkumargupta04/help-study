"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";

export default function Dashboard() {
  const router = useRouter();
  const token = useAuthStore((state) => state.token);

  useEffect(() => {
    if (!token) router.push("/login");
  }, [token, router]);

  return <h1>Welcome to Dashboard</h1>;
}
