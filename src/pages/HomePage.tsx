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
  Chip,
  Avatar,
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
} from '@mui/icons-material';
import { useTranslation } from 'react-i18next';

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
  onClick: () => void;
  isComingSoon?: boolean;
}

const FeatureCard: React.FC<FeatureCardProps> = ({
  icon,
  title,
  description,
  color,
  onClick,
  isComingSoon = false,
}) => {
  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        cursor: 'pointer',
        transition: 'transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: 4,
        },
        opacity: isComingSoon ? 0.7 : 1,
      }}
      onClick={onClick}
    >
      <CardContent sx={{ flexGrow: 1, textAlign: 'center', p: 3 }}>
        <Avatar
          sx={{
            width: 60,
            height: 60,
            bgcolor: `${color}.light`,
            color: `${color}.contrastText`,
            mx: 'auto',
            mb: 2,
          }}
        >
          {icon}
        </Avatar>
        <Typography variant="h6" component="h3" gutterBottom fontWeight="bold">
          {title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          {description}
        </Typography>
        {isComingSoon && (
          <Chip
            label="Coming Soon"
            size="small"
            color="secondary"
            variant="outlined"
          />
        )}
      </CardContent>
    </Card>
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
      icon: <SensorsIcon />,
      title: t('iot_dashboard'),
      description: t('real_time_monitoring'),
      color: 'primary',
      path: '/iot-dashboard',
      isComingSoon: false,
    },
    {
      icon: <AnalyticsIcon />,
      title: t('analytics_dashboard'),
      description: t('ai_predictions'),
      color: 'secondary',
      path: '/analytics',
      isComingSoon: false,
    },
    {
      icon: <AccountBalanceIcon />,
      title: t('government_schemes'),
      description: t('subsidies'),
      color: 'success',
      path: '/government-schemes',
      isComingSoon: false,
    },
    {
      icon: <AttachMoneyIcon />,
      title: t('financial_advisory'),
      description: t('financial_planning'),
      color: 'warning',
      path: '/financial-advisory',
      isComingSoon: false,
    },
    {
      icon: <ForumIcon />,
      title: t('farmer_community'),
      description: t('community_support'),
      color: 'info',
      path: '/farmer-community',
      isComingSoon: false,
    },
    {
      icon: <AgricultureIcon />,
      title: t('get_crop_advice'),
      description: 'Get AI-powered crop recommendations',
      color: 'primary',
      path: '/crop-advice',
    },
    {
      icon: <CameraIcon />,
      title: t('crop_disease_detection'),
      description: 'Detect crop diseases using camera',
      color: 'error',
      path: '/disease-detection',
    },
    {
      icon: <BookIcon />,
      title: t('knowledge_faqs'),
      description: 'Access farming guidelines & FAQs',
      color: 'default',
      path: '/knowledge',
    },
  ];

  const handleFeatureClick = (path: string, isComingSoon?: boolean) => {
    if (isComingSoon) {
      // Show coming soon message
      return;
    }
    navigate(path);
  };

  return (
    <Container maxWidth="lg">
      {/* Welcome Section */}
      <Box sx={{ 
        mb: 6, 
        textAlign: 'center',
        background: 'linear-gradient(135deg, rgba(46, 125, 50, 0.05) 0%, rgba(76, 175, 80, 0.05) 100%)',
        borderRadius: 3,
        p: 4,
        border: '1px solid rgba(46, 125, 50, 0.1)'
      }}>
        <Typography variant="h3" component="h1" gutterBottom fontWeight="bold" color="primary">
          {t('welcome')}
        </Typography>
        <Typography variant="h5" color="text.secondary" sx={{ mb: 3, fontWeight: 500 }}>
          {t('smart_agriculture')}
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ maxWidth: '600px', mx: 'auto', lineHeight: 1.6 }}>
          {t('advanced_farming_solutions')}
        </Typography>
      </Box>

      {/* Feature Cards Grid */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {features.map((feature, index) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
            <FeatureCard
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              color={feature.color}
              onClick={() => handleFeatureClick(feature.path, feature.isComingSoon)}
              isComingSoon={feature.isComingSoon}
            />
          </Grid>
        ))}
      </Grid>

      {/* Quick Stats */}
      <Paper
        elevation={0}
        sx={{
          p: 4,
          mb: 6,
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
            background: 'linear-gradient(45deg, rgba(255,255,255,0.1) 0%, transparent 100%)',
            pointerEvents: 'none',
          }
        }}
      >
        <Typography variant="h5" component="h2" gutterBottom textAlign="center" fontWeight="bold">
          {t('key_metrics')}
        </Typography>
        <Grid container spacing={3} sx={{ mt: 2 }}>
          <Grid item xs={12} sm={6} md={2}>
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="h3" component="div" fontWeight="bold">
                {stats.farmersHelped}
              </Typography>
              <Typography variant="body1" sx={{ opacity: 0.9 }}>
                {t('farmers_helped')}
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="h3" component="div" fontWeight="bold">
                {stats.accuracyRate}
              </Typography>
              <Typography variant="body1" sx={{ opacity: 0.9 }}>
                {t('accuracy_rate')}
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="h3" component="div" fontWeight="bold">
                {stats.cropsAnalyzed}
              </Typography>
              <Typography variant="body1" sx={{ opacity: 0.9 }}>
                {t('crops_analyzed')}
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="h3" component="div" fontWeight="bold">
                {stats.diseasesDetected}
              </Typography>
              <Typography variant="body1" sx={{ opacity: 0.9 }}>
                {t('diseases_detected')}
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="h3" component="div" fontWeight="bold">
                {stats.recommendationsGiven}
              </Typography>
              <Typography variant="body1" sx={{ opacity: 0.9 }}>
                {t('recommendations_given')}
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="h3" component="div" fontWeight="bold">
                {stats.supportAvailable}
              </Typography>
              <Typography variant="body1" sx={{ opacity: 0.9 }}>
                {t('support_available')}
              </Typography>
            </Box>
          </Grid>
        </Grid>
      </Paper>

      {/* Quick Actions */}
      <Paper elevation={0} sx={{ 
        p: 4, 
        borderRadius: 4,
        border: '1px solid rgba(46, 125, 50, 0.1)',
        background: 'linear-gradient(135deg, rgba(255,255,255,0.8) 0%, rgba(248,250,252,0.8) 100%)'
      }}>
        <Typography variant="h5" component="h2" gutterBottom fontWeight="bold" color="primary" textAlign="center">
          {t('quick_actions')}
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6} md={3}>
            <Button
              fullWidth
              variant="contained"
              startIcon={<AgricultureIcon />}
              onClick={() => navigate('/crop-advice')}
              sx={{ py: 1.5 }}
            >
              {t('get_crop_advice')}
            </Button>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Button
              fullWidth
              variant="outlined"
              startIcon={<CameraIcon />}
              onClick={() => navigate('/disease-detection')}
              sx={{ py: 1.5 }}
            >
              {t('crop_disease_detection')}
            </Button>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Button
              fullWidth
              variant="outlined"
              startIcon={<BookIcon />}
              onClick={() => navigate('/knowledge')}
              sx={{ py: 1.5 }}
            >
              {t('knowledge_faqs')}
            </Button>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Button
              fullWidth
              variant="outlined"
              startIcon={<SupportIcon />}
              onClick={() => navigate('/contact')}
              sx={{ py: 1.5 }}
            >
              {t('contact_support')}
            </Button>
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
};

export default HomePage;
