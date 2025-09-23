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
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  useTheme,
  useMediaQuery,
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
  Menu as MenuIcon,
  Close as CloseIcon,
} from '@mui/icons-material';
import { useTranslation } from 'react-i18next';


const HomePage: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [sidebarOpen, setSidebarOpen] = useState(!isMobile);

  const [stats] = useState({
    farmersHelped: '75K+',
    accuracyRate: '96.5%',
    supportAvailable: '24/7',
    cropsAnalyzed: '500K+',
    diseasesDetected: '25K+',
    recommendationsGiven: '100K+',
  });

  const menuItems = [
    {
      icon: <AgricultureIcon />,
      title: t('get_crop_advice'),
      description: 'Get AI-powered crop recommendations',
      path: '/crop-advice',
    },
    {
      icon: <CameraIcon />,
      title: t('crop_disease_detection'),
      description: 'Detect crop diseases using camera',
      path: '/disease-detection',
    },
    {
      icon: <BookIcon />,
      title: t('knowledge_faqs'),
      description: 'Access farming guidelines & FAQs',
      path: '/knowledge',
    },
    {
      icon: <SupportIcon />,
      title: t('contact_support'),
      description: 'Get help and support',
      path: '/contact',
    },
    {
      icon: <SensorsIcon />,
      title: t('iot_dashboard'),
      description: t('real_time_monitoring'),
      path: '/iot-dashboard',
    },
    {
      icon: <AnalyticsIcon />,
      title: t('analytics_dashboard'),
      description: t('ai_predictions'),
      path: '/analytics',
    },
    {
      icon: <AccountBalanceIcon />,
      title: t('government_schemes'),
      description: t('subsidies'),
      path: '/government-schemes',
    },
    {
      icon: <AttachMoneyIcon />,
      title: t('financial_advisory'),
      description: t('financial_planning'),
      path: '/financial-advisory',
    },
    {
      icon: <ForumIcon />,
      title: t('farmer_community'),
      description: t('community_support'),
      path: '/farmer-community',
    },
  ];

  const handleMenuClick = (path: string) => {
    navigate(path);
    if (isMobile) {
      setSidebarOpen(false);
    }
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      {/* Sidebar */}
      <Drawer
        variant={isMobile ? 'temporary' : 'persistent'}
        open={sidebarOpen}
        onClose={toggleSidebar}
        sx={{
          width: 300,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: 300,
            boxSizing: 'border-box',
            backgroundColor: 'background.paper',
            borderRight: '1px solid',
            borderColor: 'divider',
          },
        }}
      >
        <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Typography variant="h6" fontWeight="bold" color="primary">
              {t('quick_actions')}
            </Typography>
            {isMobile && (
              <Button
                onClick={toggleSidebar}
                startIcon={<CloseIcon />}
                size="small"
                variant="outlined"
              >
                Close
              </Button>
            )}
          </Box>
        </Box>
        
        <List sx={{ p: 1 }}>
          {menuItems.map((item, index) => (
            <ListItem key={index} disablePadding sx={{ mb: 1 }}>
              <ListItemButton
                onClick={() => handleMenuClick(item.path)}
                sx={{
                  borderRadius: 2,
                  '&:hover': {
                    backgroundColor: 'primary.light',
                    color: 'primary.contrastText',
                    '& .MuiListItemIcon-root': {
                      color: 'primary.contrastText',
                    },
                  },
                }}
              >
                <ListItemIcon sx={{ minWidth: 40 }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText 
                  primary={item.title}
                  secondary={item.description}
                  primaryTypographyProps={{ fontWeight: 500 }}
                  secondaryTypographyProps={{ fontSize: '0.75rem' }}
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Drawer>

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { sm: `calc(100% - ${sidebarOpen ? 300 : 0}px)` },
          ml: { sm: sidebarOpen ? 0 : 0 },
          transition: theme.transitions.create(['margin', 'width'], {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.leavingScreen,
          }),
        }}
      >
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

          {/* Mobile Menu Button */}
          {isMobile && (
            <Box sx={{ textAlign: 'center', mb: 3 }}>
              <Button
                variant="contained"
                startIcon={<MenuIcon />}
                onClick={toggleSidebar}
                size="large"
                sx={{ px: 4, py: 1.5 }}
              >
                Open Menu
              </Button>
            </Box>
          )}
        </Container>
      </Box>
    </Box>
  );
};

export default HomePage;
