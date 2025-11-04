import React, { useState } from 'react';
import { Box, Drawer, List, ListItem, ListItemIcon, ListItemText, AppBar, Toolbar, Typography, IconButton, Avatar, useTheme, Menu, MenuItem } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import DashboardIcon from '@mui/icons-material/Dashboard';
import BarChartIcon from '@mui/icons-material/BarChart';
import KeyIcon from '@mui/icons-material/VpnKey';
import StorageIcon from '@mui/icons-material/Storage';
import SettingsIcon from '@mui/icons-material/Settings';
import GroupIcon from '@mui/icons-material/Group';
import LogoutIcon from '@mui/icons-material/Logout';
import { useNavigate } from 'react-router-dom';

const drawerWidth = 220;

const navItems = [
  { text: 'Usage', icon: <BarChartIcon /> },
  { text: 'API keys', icon: <KeyIcon /> },
  { text: 'Logs', icon: <StorageIcon /> },
  { text: 'Evaluation', icon: <DashboardIcon /> },
  { text: 'Fine-tuning', icon: <SettingsIcon /> },
  { text: 'Users', icon: <GroupIcon /> },
  { text: 'Logout', icon: <LogoutIcon /> },
];

const menuItems = [
  { text: 'Dashboard', path: '/dashboard' },
  { text: 'Image Converter', path: '/image-converter' },
  { text: 'Editor', path: '/' },
];

function Dashboard() {
  const theme = useTheme();
  const navigate = useNavigate();
  const [menuAnchor, setMenuAnchor] = useState(null);

  const handleMenuOpen = (event) => {
    setMenuAnchor(event.currentTarget);
  };
  const handleMenuClose = () => {
    setMenuAnchor(null);
  };
  const handleMenuItemClick = (path) => {
    navigate(path);
    handleMenuClose();
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default', color: 'text.primary' }}>
      {/* Sidebar */}
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: 'border-box', bgcolor: 'background.paper', color: 'text.primary' },
        }}
      >
        <Toolbar />
        <Box sx={{ overflow: 'auto' }}>
          <List>
            {navItems.map((item) => (
              <ListItem button key={item.text}>
                <ListItemIcon sx={{ color: 'inherit' }}>{item.icon}</ListItemIcon>
                <ListItemText primary={item.text} />
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>

      {/* Main Content - AppBar with MenuIcon */}
      <Box component="main" sx={{ flexGrow: 1, p: 3, ml: `${drawerWidth}px` }}>
        <AppBar position="fixed" sx={{ width: `calc(100% - ${drawerWidth}px)`, ml: `${drawerWidth}px`, bgcolor: 'background.paper', color: 'text.primary', boxShadow: 0 }}>
          <Toolbar>
            <IconButton edge="start" color="inherit" aria-label="menu" sx={{ mr: 2 }} onClick={handleMenuOpen}>
              <MenuIcon />
            </IconButton>
            <Menu
              anchorEl={menuAnchor}
              open={Boolean(menuAnchor)}
              onClose={handleMenuClose}
            >
              {menuItems.map((item) => (
                <MenuItem key={item.text} onClick={() => handleMenuItemClick(item.path)}>
                  {item.text}
                </MenuItem>
              ))}
            </Menu>
            <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 'bold' }}>Dashboard</Typography>
            <IconButton color="inherit">
              <Avatar sx={{ bgcolor: theme.palette.primary.main }}>P</Avatar>
            </IconButton>
          </Toolbar>
        </AppBar>
        <Toolbar />
      </Box>
    </Box>
  );
}

export default Dashboard;
