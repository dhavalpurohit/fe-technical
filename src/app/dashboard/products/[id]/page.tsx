'use client';
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import {
  Box,
  Typography,
  Paper,
  Grid,
  Divider,
  Button,
  CircularProgress,
  Breadcrumbs,
  Link as MuiLink,
  Rating,
  Chip,
  Card,
  CardMedia,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { useProductStore } from '@/store/productStore';
import MainLayout from '@/components/layout/MainLayout';

export default function ProductDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const { fetchProductById } = useProductStore();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState('');

  useEffect(() => {
    const loadProduct = async () => {
      const data = await fetchProductById(id as string);
      setProduct(data);
      if (data?.images?.length > 0) {
        setActiveImage(data.images[0]);
      }
      setLoading(false);
    };
    loadProduct();
  }, [id, fetchProductById]);

  if (loading) {
    return (
      <MainLayout>
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}>
          <CircularProgress />
        </Box>
      </MainLayout>
    );
  }

  if (!product) {
    return (
      <MainLayout>
        <Typography variant="h5">Product not found</Typography>
        <Button startIcon={<ArrowBackIcon />} onClick={() => router.back()}>
          Back to Products
        </Button>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <Box sx={{ mb: 4 }}>
        <Breadcrumbs sx={{ mb: 2 }}>
          <MuiLink underline="hover" color="inherit" onClick={() => router.push('/dashboard/products')} sx={{ cursor: 'pointer' }}>
            Products
          </MuiLink>
          <Typography color="text.primary">{product.title}</Typography>
        </Breadcrumbs>
        <Button 
          startIcon={<ArrowBackIcon />} 
          onClick={() => router.push('/dashboard/products')}
          sx={{ mb: 2 }}
        >
          Back to Products
        </Button>
      </Box>

      <Grid container spacing={4}>
        {/* Images Section */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper sx={{ p: 2, borderRadius: 4, backgroundColor: '#f8fafc' }}>
            <Box
              component="img"
              src={activeImage}
              alt={product.title}
              sx={{
                width: '100%',
                height: 400,
                objectFit: 'contain',
                borderRadius: 2,
                mb: 2,
              }}
            />
            <Grid container spacing={2}>
              {product.images?.map((img: string, index: number) => (
                <Grid size={3} key={index}>
                  <Card 
                    sx={{ 
                      cursor: 'pointer', 
                      border: activeImage === img ? '2px solid' : 'none',
                      borderColor: 'primary.main',
                      borderRadius: 2
                    }}
                    onClick={() => setActiveImage(img)}
                  >
                    <CardMedia
                      component="img"
                      height="80"
                      image={img}
                      alt={`${product.title} ${index}`}
                      sx={{ objectFit: 'cover' }}
                    />
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Paper>
        </Grid>

        {/* Info Section */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Box>
            <Chip label={product.category} color="primary" sx={{ mb: 2, fontWeight: 'bold' }} />
            <Typography variant="h3" sx={{ fontWeight: 'bold' }} gutterBottom>
              {product.title}
            </Typography>
            
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
              <Rating value={product.rating} readOnly precision={0.5} />
              <Typography variant="body1" color="text.secondary">
                ({product.rating} rating)
              </Typography>
              <Typography variant="body2" color="success.main" sx={{ fontWeight: 'bold' }}>
                {product.stock} in stock
              </Typography>
            </Box>

            <Typography variant="h4" color="primary" sx={{ mb: 3, fontWeight: 'bold' }}>
              ${product.price}
              {product.discountPercentage && (
                <Typography component="span" variant="body1" color="error" sx={{ textDecoration: 'line-through', ml: 2 }}>
                  ${(product.price / (1 - product.discountPercentage / 100)).toFixed(2)}
                </Typography>
              )}
            </Typography>

            <Typography variant="body1" color="text.secondary" sx={{ fontSize: '1.1rem', mb: 2 }}>
              {product.description}
            </Typography>

            <Divider sx={{ my: 4 }} />

            <Typography variant="h6" sx={{ fontWeight: 'bold' }} gutterBottom>
              Specifications
            </Typography>
            <Grid container spacing={2}>
              <Grid size={6}>
                <Typography variant="caption" color="text.secondary">Brand</Typography>
                <Typography variant="body1" sx={{ fontWeight: 'medium' }}>{product.brand}</Typography>
              </Grid>
              <Grid size={6}>
                <Typography variant="caption" color="text.secondary">Category</Typography>
                <Typography variant="body1" sx={{ fontWeight: 'medium' }}>{product.category}</Typography>
              </Grid>
              <Grid size={6}>
                <Typography variant="caption" color="text.secondary">SKU</Typography>
                <Typography variant="body1" sx={{ fontWeight: 'medium' }}>{product.sku}</Typography>
              </Grid>
              <Grid size={6}>
                <Typography variant="caption" color="text.secondary">Weight</Typography>
                <Typography variant="body1" sx={{ fontWeight: 'medium' }}>{product.weight}g</Typography>
              </Grid>
            </Grid>

            <Box sx={{ mt: 6 }}>
              <Button 
                variant="contained" 
                size="large" 
                startIcon={<ShoppingCartIcon />}
                sx={{ px: 4, py: 1.5, borderRadius: 3, fontWeight: 'bold' }}
              >
                Add to Inventory
              </Button>
            </Box>
          </Box>
        </Grid>
      </Grid>
    </MainLayout>
  );
}
