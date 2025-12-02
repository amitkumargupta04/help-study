"use client";
import { useEffect, useState } from "react";
import { Box, TextField, Table, TableBody, TableCell, TableHead, TableRow, TableContainer, Paper, Button } from "@mui/material";
import Link from "next/link";
import { useUsersStore } from "@/store/usersStore";

export default function UsersPage() {
  const { users, total, loading, fetchUsers } = useUsersStore();
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [isMounted, setIsMounted] = useState(false);
  const limit = 10;

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (isMounted) {
      fetchUsers(limit, page * limit, search);
    }
  }, [page, search, isMounted, fetchUsers, limit]);

  const handleSearchChange = (e) => setSearch(e.target.value);

  if (!isMounted) {
    return null;
  }

  return (
    <Box suppressHydrationWarning sx={{ p: 4 }}>
      <TextField label="Search Users" value={search} onChange={handleSearchChange} sx={{ mb: 2 }} />
      {loading ? <p>Loading...</p> : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Gender</TableCell>
                <TableCell>Phone</TableCell>
                <TableCell>Company</TableCell>
                <TableCell>Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {users.map(user => (
                <TableRow key={user.id}>
                  <TableCell>{user.firstName} {user.lastName}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>{user.gender}</TableCell>
                  <TableCell>{user.phone}</TableCell>
                  <TableCell>{user.company?.name}</TableCell>
                  <TableCell>
                    <Button component={Link} href={`/users/${user.id}`} variant="outlined">View</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
      <Box sx={{ mt: 2 }}>
        <Button disabled={page === 0} onClick={() => setPage(page - 1)}>Previous</Button>
        <Button disabled={(page + 1) * limit >= total} onClick={() => setPage(page + 1)}>Next</Button>
      </Box>
    </Box>
  );
}
