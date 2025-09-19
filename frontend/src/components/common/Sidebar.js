import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { 
  Drawer, 
  Box, 
  List, 
  ListItem, 
  ListItemButton,
  ListItemIcon, 
  ListItemText, 
  Divider,
  Typography,
  Collapse,
  useTheme,
  useMediaQuery,
  alpha,
  styled,
  IconButton,
  Tooltip
} from '@mui/material';
import { Toolbar } from '@mui/material';
import { 
  Dashboard as DashboardIcon,
  Assessment as ReportIcon,
  People as UsersIcon,
  Map as MapIcon,
  Notifications as NotificationsIcon,
  Settings as SettingsIcon,
  ChevronLeft as ChevronLeftIcon,
  ExpandLess,
  ExpandMore
} from '@mui/icons-material';

const drawerWidth = 240;

const StyledDrawer = styled(Drawer)(({ theme, open }) => ({
  width: open ? drawerWidth : `calc(${theme.spacing(7)} + 1px)`,
  flexShrink: 0,
  whiteSpace: 'nowrap',
  boxSizing: 'border-box',
  '& .MuiDrawer-paper': {
    width: open ? drawerWidth : `calc(${theme.spacing(7)} + 1px)`,
    transition: theme.transitions.create('width', {
      easing: theme.transitions.easing.sharp,
      duration: open 
        ? theme.transitions.duration.enteringScreen 
        : theme.transitions.duration.leavingScreen,
    }),
    boxSizing: 'border-box',
    border: 'none',
    boxShadow: '2px 0 10px rgba(0, 0, 0, 0.1)',
    top: 64, // Matches AppBar height
    height: 'calc(100% - 64px)', // Subtracts AppBar height
    [theme.breakpoints.down('sm')]: {
      top: 56, // Mobile AppBar height
      height: 'calc(100% - 56px)', // Subtracts mobile AppBar height
    },
    overflowX: 'hidden',
  },
}));

const StyledListItemButton = styled(ListItemButton)(({ theme, selected }) => ({
  borderRadius: theme.shape.borderRadius,
  margin: '4px 8px',
  padding: '8px 12px',
  '&:hover': {
    backgroundColor: alpha(theme.palette.primary.main, 0.1),
  },
  ...(selected && {
    backgroundColor: alpha(theme.palette.primary.main, 0.15),
    color: theme.palette.primary.main,
    '& .MuiListItemIcon-root': {
      color: theme.palette.primary.main,
    },
    '&:hover': {
      backgroundColor: alpha(theme.palette.primary.main, 0.2),
    },
  }),
}));

const menuItems = [
  { 
    text: 'Dashboard', 
    icon: <DashboardIcon />, 
    path: '/',
    children: []
  },
  { 
    text: 'Nagar Nigams', 
    icon: <MapIcon />, 
    path: '/nagar-nigams',
    children: []
  },
  { 
    text: 'Reports', 
    icon: <ReportIcon />, 
    path: '/reports',
    children: [
      { text: 'Financial', path: '/reports/financial' },
      { text: 'Infrastructure', path: '/reports/infrastructure' },
      { text: 'Services', path: '/reports/services' },
    ]
  },
  { 
    text: 'Notifications', 
    icon: <NotificationsIcon />, 
    path: '/notifications',
    children: []
  },
  { 
    text: 'Users', 
    icon: <UsersIcon />, 
    path: '/users',
    children: []
  },
];

const settingsItems = [
  { text: 'Settings', icon: <SettingsIcon />, path: '/settings' },
];

const Sidebar = ({ isOpen, onClose }) => {
  const theme = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [openItems, setOpenItems] = useState({});

  // Initialize open items based on current path
  useEffect(() => {
    const newOpenItems = {};
    
    menuItems.forEach(item => {
      if (item.children.length > 0) {
        const isActive = item.children.some(child => 
          location.pathname.startsWith(child.path)
        );
        newOpenItems[item.text] = isActive;
      }
    });
    
    setOpenItems(newOpenItems);
  }, [location.pathname]);

  const handleClick = (item) => {
    if (item.children && item.children.length > 0) {
      setOpenItems(prev => ({
        ...prev,
        [item.text]: !prev[item.text]
      }));
    } else {
      navigate(item.path);
      if (isMobile) {
        onClose();
      }
    }
  };

  const isItemActive = (item) => {
    if (item.path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(item.path) && item.path !== '/';
  };

  const renderMenuItems = (items) => {
    return items.map((item) => (
      <ListItem 
        key={item.path} 
        disablePadding
        sx={{ 
          display: 'block',
          '& .MuiListItemButton-root': {
            minHeight: 48,
            justifyContent: isOpen ? 'initial' : 'center',
            px: 2.5,
          },
          '& .MuiListItemIcon-root': {
            minWidth: 0,
            mr: isOpen ? 3 : 'auto',
            justifyContent: 'center',
          },
          '& .MuiListItemText-root': {
            opacity: isOpen ? 1 : 0,
            whiteSpace: 'nowrap', // Prevents text from wrapping
            overflow: 'hidden',   // Hides overflow text
            textOverflow: 'ellipsis' // Shows ellipsis if text is too long
          },
        }}
      >
        <ListItemButton
          component={Link}
          to={item.path}
          selected={location.pathname === item.path}
        >
          <ListItemIcon
            sx={{
              minWidth: 0,
              mr: isOpen ? 3 : 'auto',
              justifyContent: 'center',
              color: location.pathname === item.path ? 'primary.main' : 'text.secondary',
            }}
          >
            {item.icon}
          </ListItemIcon>
          <ListItemText 
            primary={item.title} 
            primaryTypographyProps={{
              sx: {
                whiteSpace: 'nowrap', // Ensures text stays on one line
                overflow: 'hidden',   // Hides overflow
                textOverflow: 'ellipsis' // Shows ellipsis if text is too long
              }
            }}
          />
        </ListItemButton>
      </ListItem>
    ));
  };

  // Render mobile drawer
  const renderMobileDrawer = () => (
    <Drawer
      variant="temporary"
      open={isOpen}
      onClose={onClose}
      ModalProps={{
        keepMounted: true,
      }}
      sx={{
        display: { xs: 'block', md: 'none' },
        '& .MuiDrawer-paper': { 
          boxSizing: 'border-box',
          width: drawerWidth,
          border: 'none',
          boxShadow: theme.shadows[8],
          top: { xs: 56, sm: 64 },
          height: { xs: 'calc(100% - 56px)', sm: 'calc(100% - 64px)' },
        },
      }}
    >
      <Box
        sx={{
          height: '100vh',
          overflowY: 'auto',
          overflowX: 'hidden',
          '&::-webkit-scrollbar': {
            width: 6,
          },
          '&::-webkit-scrollbar-track': {
            background: 'transparent',
          },
          '&::-webkit-scrollbar-thumb': {
            backgroundColor: theme.palette.action.hover,
            borderRadius: 3,
            '&:hover': {
              backgroundColor: theme.palette.action.disabled,
            },
          },
        }}
      >
        {/* Header directly under AppBar */}
        <Box sx={{ height: 48, display: 'flex', alignItems: 'center', px: 2 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 700, letterSpacing: 0.5 }}>
            Menu
          </Typography>
        </Box>
        <Divider />
        <List disablePadding sx={{ pt: 0, '& > li:first-of-type .MuiListItemButton-root': { marginTop: 0 } }}>
          {renderMenuItems(menuItems)}
        </List>
        <Divider sx={{ my: 1 }} />
        <List>
          {renderMenuItems(settingsItems)}
        </List>
      </Box>
    </Drawer>
  );

  // Render desktop drawer
  const renderDesktopDrawer = () => (
    <StyledDrawer 
      variant="permanent" 
      open={isOpen}
      sx={{ 
        display: { xs: 'none', md: 'block' },
        '& .MuiDrawer-paper': { 
          border: 'none',
          boxShadow: '2px 0 10px rgba(0, 0, 0, 0.1)',
        },
      }}
    >
      <Box 
        sx={{ 
          height: '100%', 
          display: 'flex', 
          flexDirection: 'column',
          bgcolor: 'background.paper',
        }}
      >
        <Box sx={{ flexGrow: 1, overflowY: 'auto', overflowX: 'hidden' }}>
          {/* Header directly under AppBar (visible even when collapsed) */}
          <Box sx={{ 
            height: 48, 
            display: 'flex', 
            alignItems: 'center', 
            px: isOpen ? 2 : 1, 
            mb: 0,
            borderBottom: '1px solid',
            borderColor: 'divider',
            justifyContent: isOpen ? 'flex-start' : 'center',
            overflow: 'hidden'
          }}>
            {isOpen ? (
              <Typography 
                variant="subtitle2" 
                sx={{ 
                  fontWeight: 700, 
                  letterSpacing: 0.5, 
                  whiteSpace: 'nowrap', 
                  overflow: 'hidden', 
                  textOverflow: 'ellipsis' 
                }}
              >
                Menu
              </Typography>
            ) : (
              <Typography 
                variant="caption"
                sx={{ 
                  fontWeight: 700,
                  color: 'text.secondary',
                  transform: 'rotate(180deg)',
                  writingMode: 'vertical-rl',
                  textAlign: 'center',
                  lineHeight: '48px',
                  width: '100%'
                }}
              >
                Menu
              </Typography>
            )}
          </Box>
          <Divider />
          <List disablePadding sx={{ pt: 0, '& > li:first-of-type .MuiListItemButton-root': { marginTop: 0 } }}>
            {renderMenuItems(menuItems)}
          </List>
        </Box>
        
        <Box sx={{ mt: 'auto' }}>
          <Divider />
          <List>
            {renderMenuItems(settingsItems)}
          </List>
          
          {/* Collapse Button */}
          <Box 
            sx={{ 
              display: 'flex', 
              justifyContent: 'flex-end',
              p: 1,
              borderTop: `1px solid ${theme.palette.divider}`,
            }}
          >
            <Tooltip title={isOpen ? 'Collapse' : 'Expand'}>
              <IconButton 
                onClick={onClose}
                size="small"
                sx={{
                  transition: 'all 0.2s',
                  transform: isOpen ? 'rotate(0deg)' : 'rotate(180deg)',
                }}
              >
                <ChevronLeftIcon />
              </IconButton>
            </Tooltip>
          </Box>
        </Box>
      </Box>
    </StyledDrawer>
  );

  return (
    <Box
      component="nav"
      sx={{
        width: { sm: isOpen ? drawerWidth : `calc(${theme.spacing(7)} + 1px)` },
        flexShrink: { sm: 0 },
        transition: theme.transitions.create(['width', 'margin'], {
          easing: theme.transitions.easing.sharp,
          duration: theme.transitions.duration.leavingScreen,
        }),
      }}
      aria-label="mailbox folders"
    >
      {isMobile ? renderMobileDrawer() : renderDesktopDrawer()}
    </Box>
  );
};

export default Sidebar;
