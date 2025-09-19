import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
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
  styled
} from '@mui/material';
import { 
  Dashboard as DashboardIcon,
  Assessment as ReportIcon,
  People as UsersIcon,
  Map as MapIcon,
  Notifications as NotificationsIcon,
  Settings as SettingsIcon,
  ChevronLeft as ChevronLeftIcon,
  ChevronRight as ChevronRightIcon,
  ExpandLess,
  ExpandMore,
  StarBorder,
  Inbox as InboxIcon,
  Mail as MailIcon
} from '@mui/icons-material';

const drawerWidth = 240;

const StyledDrawer = styled(Drawer)(({ theme, open }) => ({
  width: drawerWidth,
  flexShrink: 0,
  whiteSpace: 'nowrap',
  boxSizing: 'border-box',
  '& .MuiDrawer-paper': {
    width: drawerWidth,
    transition: theme.transitions.create('width', {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
    boxSizing: 'border-box',
    border: 'none',
    boxShadow: '2px 0 10px rgba(0, 0, 0, 0.1)',
    overflowX: 'hidden',
    '&:hover': {
      '&::-webkit-scrollbar-thumb': {
        backgroundColor: theme.palette.action.hover,
      },
    },
    '&::-webkit-scrollbar': {
      width: 6,
      height: 6,
    },
    '&::-webkit-scrollbar-track': {
      background: 'transparent',
    },
    '&::-webkit-scrollbar-thumb': {
      backgroundColor: 'transparent',
      borderRadius: 4,
      '&:hover': {
        backgroundColor: theme.palette.action.disabled,
      },
    },
  },
  ...(!open && {
    width: `calc(${theme.spacing(7)} + 1px)`,
    [theme.breakpoints.up('sm')]: {
      width: `calc(${theme.spacing(8)} + 1px)`,
    },
    '& .MuiDrawer-paper': {
      overflowX: 'hidden',
      width: `calc(${theme.spacing(7)} + 1px)`,
      [theme.breakpoints.up('sm')]: {
        width: `calc(${theme.spacing(8)} + 1px)`,
      },
      transition: theme.transitions.create(['width', 'margin'], {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.leavingScreen,
      }),
    },
  }),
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

  const renderMenuItems = (items, isSubmenu = false) => {
    return items.map((item) => (
      <React.Fragment key={item.text}>
        <ListItem 
          disablePadding 
          sx={{ 
            display: 'block',
            ...(isSubmenu && { pl: 3 })
          }}
        >
          <StyledListItemButton
            selected={isItemActive(item)}
            onClick={() => handleClick(item)}
            sx={{
              minHeight: 48,
              justifyContent: isOpen ? 'initial' : 'center',
              px: 2.5,
            }}
          >
            <ListItemIcon
              sx={{
                minWidth: 0,
                mr: isOpen ? 3 : 'auto',
                justifyContent: 'center',
                color: isItemActive(item) ? 'primary.main' : 'text.secondary',
              }}
            >
              {item.icon}
            </ListItemIcon>
            <ListItemText 
              primary={item.text} 
              primaryTypographyProps={{
                fontSize: '0.875rem',
                fontWeight: isItemActive(item) ? 600 : 400,
              }}
              sx={{
                opacity: isOpen ? 1 : 0,
                transition: 'opacity 0.2s',
              }}
            />
            {item.children && item.children.length > 0 && isOpen && (
              openItems[item.text] ? <ExpandLess /> : <ExpandMore />
            )}
          </StyledListItemButton>
        </ListItem>
        
        {item.children && item.children.length > 0 && (
          <Collapse 
            in={openItems[item.text] && isOpen} 
            timeout="auto" 
            unmountOnExit
            sx={{
              '& .MuiCollapse-wrapperInner': {
                pl: 2,
              },
            }}
          >
            {renderMenuItems(item.children, true)}
          </Collapse>
        )}
      </React.Fragment>
    ));
  };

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
      {/* Mobile Drawer */}
      <Drawer
        variant={isMobile ? 'temporary' : 'permanent'}
        open={isMobile ? isOpen : true}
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
          <Box sx={{ height: 64, display: 'flex', alignItems: 'center', px: 2, mb: 1 }}>
            <Typography variant="h6" noWrap component="div" sx={{ fontWeight: 600 }}>
              Menu
            </Typography>
            <Box sx={{ flexGrow: 1 }} />
            <IconButton onClick={onClose}>
              <ChevronLeftIcon />
            </IconButton>
          </Box>
          <Divider />
          <List>
            {renderMenuItems(menuItems)}
          </List>
          <Divider sx={{ my: 1 }} />
          <List>
            {renderMenuItems(settingsItems)}
          </List>
        </Box>
      </Drawer>

      {/* Desktop Drawer */}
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
            <Box sx={{ height: 64, display: 'flex', alignItems: 'center', px: 2, mb: 1 }}>
              <Typography 
                variant="h6" 
                noWrap 
                component="div" 
                sx={{ 
                  fontWeight: 600,
                  opacity: isOpen ? 1 : 0,
                  transition: 'opacity 0.2s',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                Menu
              </Typography>
            </Box>
            <Divider />
            <List>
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
            </Box>
          </Box>
        </Box>
      </StyledDrawer>
    </Box>
  );
};

export default Sidebar;
