"use client";
import { useState, useEffect } from "react";
import { Box, Paper, TextField, Button, Typography } from "@mui/material";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";

export default function LoginPage() {
  const router = useRouter();
  const login = useAuthStore((state) => state.login);
  const [isMounted, setIsMounted] = useState(false);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleLogin = async () => {
    const success = await login(username, password);
    if (success) router.push("/dashboard");
    else alert("Invalid credentials");
  };

  if (!isMounted) {
    return null;
  }

  return (
    <Box suppressHydrationWarning sx={{ height: "100vh", display: "flex", justifyContent: "center", alignItems: "center" }}>
      <Paper sx={{ p: 4, width: 350 }}>
        <Typography variant="h5" mb={2}>Admin Login</Typography>
        <TextField label="Username" fullWidth value={username} onChange={(e) => setUsername(e.target.value)} sx={{ mb: 2 }} />
        <TextField label="Password" type="password" fullWidth value={password} onChange={(e) => setPassword(e.target.value)} sx={{ mb: 2 }} />
        <Button variant="contained" fullWidth onClick={handleLogin}>Login</Button>
      </Paper>
    </Box>
  );
}
