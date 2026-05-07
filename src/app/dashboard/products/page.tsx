'use client';
import { useEffect, useState, useCallback } from 'react';
import {
  Typography,
  Grid,
  Card,
  CardMedia,
  CardContent,
  CardActionArea,
  Box,
  TextField,
  MenuItem,
  CircularProgress,
  Pagination,
  Rating,
  Chip,
} from '@mui/material';
import { useRouter } from 'next/navigation';
import { useProductStore } from '@/store/productStore';
import MainLayout from '@/components/layout/MainLayout';
import React from 'react';

const ProductCard = React.memo(({ product, onClick }: { product: any, onClick: (id: number) => void }) => (
  <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', borderRadius: 3, transition: 'transform 0.2s', '&:hover': { transform: 'translateY(-4px)' } }}>
      <CardActionArea onClick={() => onClick(product.id)} sx={{ flexGrow: 1 }}>
        <CardMedia
          component="img"
          height="200"
          image={product.thumbnail}
          alt={product.title}
          sx={{ objectFit: 'cover', p: 2, backgroundColor: '#f8fafc' }}
        />
        <CardContent>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Chip label={product.category} size="small" color="primary" variant="outlined" />
            <Typography variant="h6" color="primary" sx={{ fontWeight: 'bold' }}>
              ${product.price}
            </Typography>
          </Box>
          <Typography gutterBottom variant="h6" component="div" sx={{ fontWeight: 'bold' }} noWrap>
            {product.title}
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Rating value={product.rating} readOnly precision={0.5} size="small" />
            <Typography variant="body2" color="text.secondary">
              ({product.rating})
            </Typography>
          </Box>
        </CardContent>
      </CardActionArea>
    </Card>
  </Grid>
));

ProductCard.displayName = 'ProductCard';

export default function ProductsPage() {
  const router = useRouter();
  const { products, total, loading, categories, fetchProducts, fetchCategories, fetchProductsByCategory, searchProducts } = useProductStore();
  
  const [page, setPage] = useState(1);
  const [rowsPerPage] = useState(12);
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState('all');

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  useEffect(() => {
    if (category !== 'all') {
      fetchProductsByCategory(category);
    } else {
      fetchProducts(rowsPerPage, (page - 1) * rowsPerPage);
    }
  }, [page, rowsPerPage, category, fetchProducts, fetchProductsByCategory]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchQuery) {
        searchProducts(searchQuery);
      } else if (category === 'all') {
        fetchProducts(rowsPerPage, (page - 1) * rowsPerPage);
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [searchQuery, searchProducts, fetchProducts, rowsPerPage, page, category]);

  const handlePageChange = (event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
  };

  const handleProductClick = useCallback((id: number) => {
    router.push(`/dashboard/products/${id}`);
  }, [router]);

  return (
    <MainLayout>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold' }} gutterBottom>
          Products
        </Typography>
        
        <Grid container spacing={2} sx={{ mt: 1 }}>
          <Grid size={{ xs: 12, sm: 6, md: 8 }}>
            <TextField
              fullWidth
              placeholder="Search products..."
              variant="outlined"
              size="small"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              sx={{ backgroundColor: 'white' }}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <TextField
              select
              fullWidth
              label="Category"
              variant="outlined"
              size="small"
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
                setPage(1);
              }}
              sx={{ backgroundColor: 'white' }}
            >
              <MenuItem value="all">All Categories</MenuItem>
              {categories.map((cat) => (
                <MenuItem key={cat} value={cat}>
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
        </Grid>
      </Box>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
          <CircularProgress />
        </Box>
      ) : (
        <>
          <Grid container spacing={3}>
            {products.map((product) => (
              <ProductCard key={product.id} product={product} onClick={handleProductClick} />
            ))}
            {products.length === 0 && (
              <Grid size={12}>
                <Box sx={{ textAlign: 'center', py: 8 }}>
                  <Typography variant="h6" color="text.secondary">No products found</Typography>
                </Box>
              </Grid>
            )}
          </Grid>
          
          <Box sx={{ mt: 6, display: 'flex', justifyContent: 'center' }}>
            <Pagination 
              count={Math.ceil(total / rowsPerPage)} 
              page={page} 
              onChange={handlePageChange} 
              color="primary"
              size="large"
            />
          </Box>
        </>
      )}
    </MainLayout>
  );
}
