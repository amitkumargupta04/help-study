"use client";
import { useEffect, useState, use } from "react";
import { useRouter } from "next/navigation";
import { Box, Paper, Typography, Button } from "@mui/material";

export default function UserDetailPage({ params }) {
  const { id } = use(params);
  const router = useRouter();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      const res = await fetch(`https://dummyjson.com/users/${id}`);
      const data = await res.json();
      setUser(data);
    };
    fetchUser();
  }, [id]);

  if (!user) return <Typography>Loading...</Typography>;

  return (
    <Box sx={{ p: 4 }}>
      <Button variant="outlined" onClick={() => router.push("/users")} sx={{ mb: 2 }}>Back to Users</Button>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" mb={2}>{user.firstName} {user.lastName}</Typography>
        <Typography><strong>Email:</strong> {user.email}</Typography>
        <Typography><strong>Phone:</strong> {user.phone}</Typography>
        <Typography><strong>Gender:</strong> {user.gender}</Typography>
        <Typography><strong>Company:</strong> {user.company?.name}</Typography>
        <Typography><strong>Department:</strong> {user.company?.department}</Typography>
        <Typography><strong>Title:</strong> {user.company?.title}</Typography>
      </Paper>
    </Box>
  );
}
