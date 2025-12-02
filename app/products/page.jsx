"use client";
import { useEffect, useState } from "react";
import { Box, Grid, Card, CardMedia, CardContent, Typography, Button, TextField, MenuItem } from "@mui/material";
import Link from "next/link";
import { useProductsStore } from "@/store/productsStore";

export default function ProductsPage() {
  const { products, total, loading, categories, fetchProducts, fetchCategories, fetchByCategory } = useProductsStore();
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [isMounted, setIsMounted] = useState(false);
  const limit = 10;

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (isMounted) {
      fetchProducts(limit, page * limit, search);
      fetchCategories();
    }
  }, [page, search, isMounted, fetchProducts, fetchCategories, limit]);

  const handleSearchChange = (e) => setSearch(e.target.value);

  const handleCategoryChange = (e) => {
    const category = e.target.value;
    setSelectedCategory(category);
    if (category) fetchByCategory(category);
    else fetchProducts(limit, page * limit, search);
  };

  if (!isMounted) {
    return null;
  }

  return (
    <Box suppressHydrationWarning sx={{ p: 4 }}>
      <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
        <TextField label="Search Products" value={search} onChange={handleSearchChange} />
        <TextField select label="Category" value={selectedCategory} onChange={handleCategoryChange} sx={{ width: 200 }}>
          <MenuItem value="">All</MenuItem>
          {categories.map((cat, i) => {
            // categories may be strings or objects { slug, name, url }
            const label = typeof cat === 'string' ? cat : (cat.name ?? cat.slug ?? JSON.stringify(cat));
            const value = typeof cat === 'string' ? cat : (cat.slug ?? cat.name ?? JSON.stringify(cat));
            return (
              <MenuItem key={`${value}-${i}`} value={value}>{label}</MenuItem>
            )
          })}
        </TextField>
      </Box>

      {loading ? <p>Loading...</p> : (
        <Grid container spacing={2}>
          {products.map((product, i) => (
            <Grid item xs={12} sm={6} md={4} key={product?.id ?? i}>
              <Card>
                <CardMedia component="img" height="140" image={product.thumbnail} alt={product.title} />
                <CardContent>
                  <Typography variant="h6">{product.title}</Typography>
                  <Typography>Price: ${product.price}</Typography>
                  <Typography>Category: {product.category}</Typography>
                  <Typography>Rating: {product.rating}</Typography>
                  <Button component={Link} href={`/products/${product.id}`} variant="outlined" sx={{ mt: 1 }}>
                    View Details
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      <Box sx={{ mt: 2 }}>
        <Button disabled={page === 0} onClick={() => setPage(page - 1)}>Previous</Button>
        <Button disabled={(page + 1) * limit >= total} onClick={() => setPage(page + 1)}>Next</Button>
      </Box>
    </Box>
  );
}
