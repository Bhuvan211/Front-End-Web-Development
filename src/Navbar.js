import React, { useState } from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import MenuIcon from '@mui/icons-material/Menu';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Box from '@mui/material/Box';
import { useNavigate } from 'react-router-dom';

function Navbar({ isLoggedIn, onLogin, onLogout, onSignup, theme, onToggleTheme }) {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  const navigate = useNavigate();

  const handleMenuClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleMenuClose = () => {
    setAnchorEl(null);
  };
  const handleMenuItemClick = (path) => {
    navigate(path);
    handleMenuClose();
  };

  return (
    <AppBar position="static" color="default" elevation={1}>
      <Toolbar>
        <IconButton edge="start" color="inherit" aria-label="menu" sx={{ mr: 2 }} onClick={handleMenuClick}>
          <MenuIcon />
        </IconButton>
        <Menu
          anchorEl={anchorEl}
          open={open}
          onClose={handleMenuClose}
        >
          <MenuItem onClick={() => handleMenuItemClick('/dashboard')}>Dashboard</MenuItem>
          <MenuItem onClick={() => handleMenuItemClick('/image-converter')}>Image Converter</MenuItem>
          <MenuItem onClick={() => handleMenuItemClick('/')}>Editor</MenuItem>
        </Menu>
        <Typography variant="h6" sx={{ flexGrow: 0, fontWeight: 'bold', mr: 2 }}>
          Logo
        </Typography>
        <TextField
          variant="outlined"
          size="small"
          placeholder="Search..."
          sx={{ flexGrow: 1, mx: 2, minWidth: 120, background: '#fff', borderRadius: 1 }}
        />
        <IconButton color="inherit" onClick={onToggleTheme} title="Toggle theme">
          {theme === 'dark' ? <Brightness7Icon /> : <Brightness4Icon />}
        </IconButton>
        {isLoggedIn ? (
          <Button color="primary" variant="contained" onClick={onLogout} sx={{ ml: 1 }}>
            Logout
          </Button>
        ) : (
          <Box sx={{ display: 'flex', gap: 1, ml: 1 }}>
            <Button color="primary" variant="outlined" onClick={onLogin}>
              Login
            </Button>
            <Button color="primary" variant="contained" onClick={onSignup}>
              Signup
            </Button>
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
