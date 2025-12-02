"use client";
import React, { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Box, AppBar, Toolbar, Typography, Button } from '@mui/material';
import Link from 'next/link';
import { useAuthStore } from '../../store/authStore';

export default function ClientNavbar() {
  const token = useAuthStore((state) => state.token);
  const logout = useAuthStore((state) => state.logout);
  const router = useRouter();
  const pathname = usePathname();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    useAuthStore.getState().initToken();
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (isMounted && !token && pathname !== '/login') {
      router.push('/login');
    }
  }, [token, pathname, router, isMounted]);

  if (!isMounted) {
    return null;
  }

  return (
    <Box>
      <AppBar position="static">
        <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Typography variant="h6">Help Study Abroad</Typography>
          {token && (
            <Box sx={{ display: 'flex', gap: 2 }}>
              <Button color="inherit" component={Link} href="/dashboard">Dashboard</Button>
              <Button color="inherit" component={Link} href="/users">Users</Button>
              <Button color="inherit" component={Link} href="/products">Products</Button>
              <Button color="inherit" onClick={() => { logout(); router.push('/login'); }}>Logout</Button>
            </Box>
          )}
        </Toolbar>
      </AppBar>
    </Box>
  );
}
