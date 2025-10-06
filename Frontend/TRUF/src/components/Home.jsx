import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import { styled } from '@mui/material/styles';

const HomeContainer = styled(Box)(({ theme }) => ({
  minHeight: '100vh',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  background: 'linear-gradient(120deg, #e0ffe0 0%, #e1f0e5 100%)',
  padding: '0 16px',
}));

const HeroImage = styled('img')({
  width: '320px',
  maxWidth: '90vw',
  borderRadius: '18px',
  boxShadow: '0 4px 32px rgba(67,233,123,0.13)',
  marginBottom: 32,
  marginTop: 16,
});

const Home = () => {
  return (
    <HomeContainer>
      <Typography variant="h2" sx={{ fontWeight: 800, color: '#076b18', mb: 2, textAlign: 'center', letterSpacing: 2 }}>
        Welcome to TRUF Sports!
      </Typography>
      <Typography variant="h5" sx={{ color: '#007bff', mb: 3, textAlign: 'center', fontWeight: 500 }}>
        Discover, Learn, and Enjoy Your Favorite Sports
      </Typography>
      <HeroImage src="/public/background 1.jpg" alt="Sports" />
      <Typography variant="body1" sx={{ color: '#333', maxWidth: 500, textAlign: 'center', mb: 4 }}>
        Explore a world of sports, from Football and Cricket to Kabaddi and Hockey. Sign up or log in to get started!
      </Typography>
      <Button variant="contained" color="success" size="large" href="/login" sx={{ fontWeight: 700, px: 4, borderRadius: 3 }}>
        Get Started
      </Button>
    </HomeContainer>
  );
};

export default Home;