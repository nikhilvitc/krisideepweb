import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Container,
  Paper,
  Avatar,
  IconButton,
  Fade,
  Grow,
} from '@mui/material';
import {
  Sensors as SensorsIcon,
  Analytics as AnalyticsIcon,
  AccountBalance as AccountBalanceIcon,
  AttachMoney as AttachMoneyIcon,
  Forum as ForumIcon,
  Agriculture as AgricultureIcon,
  CameraAlt as CameraIcon,
  Book as BookIcon,
  Support as SupportIcon,
  TrendingUp as TrendingUpIcon,
  Speed as SpeedIcon,
  Security as SecurityIcon,
  Star as StarIcon,
} from '@mui/icons-material';
import { useTranslation } from 'react-i18next';


interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
  onClick: () => void;
  delay?: number;
}

const FeatureCard: React.FC<FeatureCardProps> = ({
  icon,
  title,
  description,
  color,
  onClick,
  delay = 0,
}) => {
  return (
    <Grow in={true} timeout={800 + delay}>
      <Card
        sx={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          cursor: 'pointer',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          background: 'linear-gradient(145deg, #ffffff 0%, #f8fafc 100%)',
          border: '1px solid rgba(46, 125, 50, 0.1)',
          borderRadius: 3,
          position: 'relative',
          overflow: 'hidden',
          '&:hover': {
            transform: 'translateY(-8px) scale(1.02)',
            boxShadow: '0 20px 40px rgba(46, 125, 50, 0.15)',
            border: '1px solid rgba(46, 125, 50, 0.3)',
            '& .feature-icon': {
              transform: 'scale(1.1) rotate(5deg)',
            },
            '& .feature-title': {
              color: 'primary.main',
            },
          },
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '4px',
            background: `linear-gradient(90deg, ${color === 'primary' ? '#2E7D32' : color === 'secondary' ? '#FF8F00' : color === 'success' ? '#4CAF50' : color === 'warning' ? '#FF9800' : color === 'error' ? '#F44336' : '#2196F3'} 0%, transparent 100%)`,
          },
        }}
        onClick={onClick}
      >
        <CardContent sx={{ flexGrow: 1, textAlign: 'center', p: 4 }}>
          <Avatar
            className="feature-icon"
            sx={{
              width: 80,
              height: 80,
              bgcolor: `${color}.light`,
              color: `${color}.contrastText`,
              mx: 'auto',
              mb: 3,
              transition: 'all 0.3s ease',
              boxShadow: `0 8px 20px ${color === 'primary' ? 'rgba(46, 125, 50, 0.3)' : color === 'secondary' ? 'rgba(255, 143, 0, 0.3)' : color === 'success' ? 'rgba(76, 175, 80, 0.3)' : color === 'warning' ? 'rgba(255, 152, 0, 0.3)' : color === 'error' ? 'rgba(244, 67, 54, 0.3)' : 'rgba(33, 150, 243, 0.3)'}`,
            }}
          >
            {icon}
          </Avatar>
          <Typography 
            className="feature-title"
            variant="h6" 
            component="h3" 
            gutterBottom 
            fontWeight="bold"
            sx={{ 
              transition: 'color 0.3s ease',
              mb: 2,
            }}
          >
            {title}
          </Typography>
          <Typography 
            variant="body2" 
            color="text.secondary" 
            sx={{ 
              lineHeight: 1.6,
              fontSize: '0.9rem',
            }}
          >
            {description}
          </Typography>
        </CardContent>
      </Card>
    </Grow>
  );
};

const HomePage: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [stats] = useState({
    farmersHelped: '75K+',
    accuracyRate: '96.5%',
    supportAvailable: '24/7',
    cropsAnalyzed: '500K+',
    diseasesDetected: '25K+',
    recommendationsGiven: '100K+',
  });

  const features = [
    {
      icon: <AgricultureIcon sx={{ fontSize: 40 }} />,
      title: t('get_crop_advice'),
      description: 'Get AI-powered crop recommendations based on soil conditions and weather data',
      color: 'primary',
      path: '/crop-advice',
    },
    {
      icon: <CameraIcon sx={{ fontSize: 40 }} />,
      title: t('crop_disease_detection'),
      description: 'Detect crop diseases instantly using advanced computer vision technology',
      color: 'error',
      path: '/disease-detection',
    },
    {
      icon: <SensorsIcon sx={{ fontSize: 40 }} />,
      title: t('iot_dashboard'),
      description: 'Monitor your farm in real-time with IoT sensors and smart analytics',
      color: 'info',
      path: '/iot-dashboard',
    },
    {
      icon: <AnalyticsIcon sx={{ fontSize: 40 }} />,
      title: t('analytics_dashboard'),
      description: 'Get detailed insights and predictions for better farming decisions',
      color: 'secondary',
      path: '/analytics',
    },
    {
      icon: <AccountBalanceIcon sx={{ fontSize: 40 }} />,
      title: t('government_schemes'),
      description: 'Access government subsidies, loans, and agricultural schemes',
      color: 'success',
      path: '/government-schemes',
    },
    {
      icon: <AttachMoneyIcon sx={{ fontSize: 40 }} />,
      title: t('financial_advisory'),
      description: 'Get expert financial guidance and investment advice for farming',
      color: 'warning',
      path: '/financial-advisory',
    },
    {
      icon: <ForumIcon sx={{ fontSize: 40 }} />,
      title: t('farmer_community'),
      description: 'Connect with farmers worldwide and share knowledge and experiences',
      color: 'primary',
      path: '/farmer-community',
    },
    {
      icon: <BookIcon sx={{ fontSize: 40 }} />,
      title: t('knowledge_faqs'),
      description: 'Access comprehensive farming guidelines, tips, and expert advice',
      color: 'info',
      path: '/knowledge',
    },
  ];

  const handleFeatureClick = (path: string) => {
    navigate(path);
  };

  return (
    <Box sx={{ minHeight: '100vh', background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)' }}>
      <Container maxWidth="xl" sx={{ py: 4 }}>
        {/* Hero Section */}
        <Fade in={true} timeout={1000}>
          <Box sx={{ 
            textAlign: 'center', 
            mb: 8,
            background: 'linear-gradient(135deg, rgba(46, 125, 50, 0.08) 0%, rgba(76, 175, 80, 0.08) 100%)',
            borderRadius: 4,
            p: 6,
            border: '1px solid rgba(46, 125, 50, 0.1)',
            position: 'relative',
            overflow: 'hidden',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'radial-gradient(circle at 20% 80%, rgba(46, 125, 50, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(76, 175, 80, 0.1) 0%, transparent 50%)',
              pointerEvents: 'none',
            }
          }}>
            <Typography 
              variant="h2" 
              component="h1" 
              gutterBottom 
              fontWeight="bold" 
              color="primary"
              sx={{ 
                fontSize: { xs: '2.5rem', md: '3.5rem' },
                mb: 3,
                background: 'linear-gradient(135deg, #2E7D32 0%, #4CAF50 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              {t('welcome')}
            </Typography>
            <Typography 
              variant="h4" 
              color="text.secondary" 
              sx={{ 
                mb: 4, 
                fontWeight: 500,
                fontSize: { xs: '1.5rem', md: '2rem' },
              }}
            >
              {t('smart_agriculture')}
            </Typography>
            <Typography 
              variant="h6" 
              color="text.secondary" 
              sx={{ 
                maxWidth: '800px', 
                mx: 'auto', 
                lineHeight: 1.8,
                fontSize: { xs: '1rem', md: '1.25rem' },
              }}
            >
              {t('advanced_farming_solutions')}
            </Typography>
          </Box>
        </Fade>

        {/* Features Grid */}
        <Box sx={{ mb: 8 }}>
          <Typography 
            variant="h3" 
            component="h2" 
            textAlign="center" 
            fontWeight="bold" 
            color="primary"
            sx={{ mb: 6 }}
          >
            Our Features
          </Typography>
          <Grid container spacing={4}>
            {features.map((feature, index) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
                <FeatureCard
                  icon={feature.icon}
                  title={feature.title}
                  description={feature.description}
                  color={feature.color}
                  onClick={() => handleFeatureClick(feature.path)}
                  delay={index * 100}
                />
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Stats Section */}
        <Fade in={true} timeout={1500}>
          <Paper
            elevation={0}
            sx={{
              p: 6,
              mb: 8,
              background: 'linear-gradient(135deg, #2e7d32 0%, #4caf50 100%)',
              color: 'white',
              borderRadius: 4,
              position: 'relative',
              overflow: 'hidden',
              '&::before': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'radial-gradient(circle at 30% 20%, rgba(255,255,255,0.1) 0%, transparent 50%), radial-gradient(circle at 70% 80%, rgba(255,255,255,0.05) 0%, transparent 50%)',
                pointerEvents: 'none',
              }
            }}
          >
            <Typography 
              variant="h4" 
              component="h2" 
              gutterBottom 
              textAlign="center" 
              fontWeight="bold"
              sx={{ mb: 4 }}
            >
              {t('key_metrics')}
            </Typography>
            <Grid container spacing={4}>
              {[
                { value: stats.farmersHelped, label: t('farmers_helped'), icon: <StarIcon /> },
                { value: stats.accuracyRate, label: t('accuracy_rate'), icon: <TrendingUpIcon /> },
                { value: stats.cropsAnalyzed, label: t('crops_analyzed'), icon: <AgricultureIcon /> },
                { value: stats.diseasesDetected, label: t('diseases_detected'), icon: <SecurityIcon /> },
                { value: stats.recommendationsGiven, label: t('recommendations_given'), icon: <SpeedIcon /> },
                { value: stats.supportAvailable, label: t('support_available'), icon: <SupportIcon /> },
              ].map((stat, index) => (
                <Grid item xs={12} sm={6} md={2} key={index}>
                  <Box sx={{ textAlign: 'center' }}>
                    <IconButton
                      sx={{
                        color: 'white',
                        mb: 2,
                        '& .MuiSvgIcon-root': {
                          fontSize: '2rem',
                        },
                      }}
                    >
                      {stat.icon}
                    </IconButton>
                    <Typography 
                      variant="h3" 
                      component="div" 
                      fontWeight="bold"
                      sx={{ mb: 1 }}
                    >
                      {stat.value}
                    </Typography>
                    <Typography 
                      variant="body1" 
                      sx={{ 
                        opacity: 0.9,
                        fontSize: '0.9rem',
                        fontWeight: 500,
                      }}
                    >
                      {stat.label}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Paper>
        </Fade>

        {/* Call to Action */}
        <Fade in={true} timeout={2000}>
          <Box sx={{ textAlign: 'center' }}>
            <Typography 
              variant="h4" 
              component="h2" 
              fontWeight="bold" 
              color="primary"
              sx={{ mb: 3 }}
            >
              Ready to Transform Your Farming?
            </Typography>
            <Typography 
              variant="h6" 
              color="text.secondary"
              sx={{ mb: 4, maxWidth: '600px', mx: 'auto' }}
            >
              Join thousands of farmers who are already using कृषि दीप to improve their crop yields and farming efficiency.
            </Typography>
            <Button
              variant="contained"
              size="large"
              startIcon={<AgricultureIcon />}
              onClick={() => navigate('/crop-advice')}
              sx={{
                px: 6,
                py: 2,
                fontSize: '1.1rem',
                fontWeight: 600,
                borderRadius: 3,
                background: 'linear-gradient(135deg, #2E7D32 0%, #4CAF50 100%)',
                '&:hover': {
                  background: 'linear-gradient(135deg, #1B5E20 0%, #2E7D32 100%)',
                  transform: 'translateY(-2px)',
                  boxShadow: '0 8px 25px rgba(46, 125, 50, 0.3)',
                },
                transition: 'all 0.3s ease',
              }}
            >
              Get Started Now
            </Button>
          </Box>
        </Fade>
      </Container>
    </Box>
  );
};

export default HomePage;
