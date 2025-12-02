"use client";
import { useEffect, useState, use } from "react";
import { useRouter } from "next/navigation";
import { Box, Typography, Button, Paper, Grid } from "@mui/material";

export default function ProductDetailPage({ params }) {
  const { id } = use(params);
  const router = useRouter();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      const res = await fetch(`https://dummyjson.com/products/${id}`);
      const data = await res.json();
      setProduct(data);
    };
    fetchProduct();
  }, [id]);

  if (!product) return <Typography>Loading...</Typography>;

  return (
    <Box sx={{ p: 4 }}>
      <Button variant="outlined" onClick={() => router.push("/products")} sx={{ mb: 2 }}>Back to Products</Button>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h4" mb={2}>{product.title}</Typography>
        <Typography variant="h6">Price: ${product.price}</Typography>
        <Typography>Category: {product.category}</Typography>
        <Typography>Rating: {product.rating}</Typography>
        <Typography mb={2}>{product.description}</Typography>

        <Grid container spacing={2}>
          {product.images.map((img, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <img src={img} alt={`${product.title} ${index}`} style={{ width: "100%", borderRadius: 8 }} />
            </Grid>
          ))}
        </Grid>
      </Paper>
    </Box>
  );
}
