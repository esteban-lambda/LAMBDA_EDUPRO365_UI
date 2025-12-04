import { Box, AppBar, Toolbar, Typography, IconButton, Avatar, Menu, MenuItem, Drawer, List, ListItem, ListItemIcon, ListItemText, ListItemButton, Divider } from '@mui/material';
import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Menu as MenuIcon, Dashboard, Assignment, Grade, Settings, Logout, Person, AssignmentTurnedIn, TrendingUp, Assessment, ManageAccounts, School } from '@mui/icons-material';
import { useAuth, getRoleDisplayName } from '../../modules/Usuarios';
import { ROLES } from '../constants';

const drawerWidth = 240;

// Menú para Administradores
const adminMenuItems = [
  { text: 'Dashboard', icon: <Dashboard />, path: '/dashboard', roles: [ROLES.ADMINISTRADOR, ROLES.ADMIN] },
  { text: 'Gestión de Usuarios', icon: <ManageAccounts />, path: '/usuarios', roles: [ROLES.ADMINISTRADOR, ROLES.ADMIN] },
  { text: 'Asignaturas', icon: <School />, path: '/cursos', roles: [ROLES.ADMINISTRADOR, ROLES.ADMIN] },
  { text: 'Reportes', icon: <Assessment />, path: '/reportes', roles: [ROLES.ADMINISTRADOR, ROLES.ADMIN] },
];

// Menú para Docentes
const docenteMenuItems = [
  { text: 'Dashboard', icon: <Dashboard />, path: '/dashboard', roles: [ROLES.DOCENTE, ROLES.PROFESOR] },
  { text: 'Mis Asignaturas', icon: <School />, path: '/cursos', roles: [ROLES.DOCENTE, ROLES.PROFESOR] },
  { text: 'Tareas', icon: <Assignment />, path: '/tareas', roles: [ROLES.DOCENTE, ROLES.PROFESOR] },
  { text: 'Entregas', icon: <AssignmentTurnedIn />, path: '/entregas', roles: [ROLES.DOCENTE, ROLES.PROFESOR] },
  { text: 'Calificaciones', icon: <Grade />, path: '/calificaciones', roles: [ROLES.DOCENTE, ROLES.PROFESOR] },
  { text: 'Reportes', icon: <Assessment />, path: '/reportes', roles: [ROLES.DOCENTE, ROLES.PROFESOR] },
];

// Menú para Estudiantes
const estudianteMenuItems = [
  { text: 'Dashboard', icon: <Dashboard />, path: '/dashboard', roles: [ROLES.ESTUDIANTE] },
  { text: 'Mis Cursos', icon: <School />, path: '/cursos', roles: [ROLES.ESTUDIANTE] },
  { text: 'Tareas', icon: <Assignment />, path: '/tareas', roles: [ROLES.ESTUDIANTE] },
  { text: 'Mis Entregas', icon: <AssignmentTurnedIn />, path: '/entregas', roles: [ROLES.ESTUDIANTE] },
  { text: 'Calificaciones', icon: <Grade />, path: '/calificaciones', roles: [ROLES.ESTUDIANTE] },
  { text: 'Mi Progreso', icon: <TrendingUp />, path: '/progreso', roles: [ROLES.ESTUDIANTE] },
];

export const Layout = ({ children }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const { user, logout, role, isAdmin, isDocente, isEstudiante } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Determinar qué menú mostrar según el rol
  const getMenuItems = () => {
    if (isAdmin) return adminMenuItems;
    if (isDocente) return docenteMenuItems;
    if (isEstudiante) return estudianteMenuItems;
    return [];
  };

  const menuItems = getMenuItems();

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const drawer = (
    <Box sx={{ height: '100%', bgcolor: '#FFFFFF' }}>
      <Box sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <Box
          sx={{
            width: 36,
            height: 36,
            borderRadius: 1.5,
            bgcolor: '#4169FF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Typography variant="body1" sx={{ color: 'white', fontWeight: 700, fontSize: '16px' }}>
            EP
          </Typography>
        </Box>
        <Typography variant="h6" fontWeight={700} sx={{ fontSize: '18px', color: '#1A202C' }}>
          EduPro 360
        </Typography>
      </Box>
      
      <List sx={{ px: 2, py: 1 }}>
        {menuItems.map((item) => (
          <ListItemButton
            key={item.text}
            onClick={() => navigate(item.path)}
            selected={location.pathname === item.path}
            sx={{
              borderRadius: 1.5,
              mb: 0.5,
              py: 1.5,
              px: 2,
              '&.Mui-selected': {
                bgcolor: '#EBF4FF',
                color: '#4169FF',
                '& .MuiListItemIcon-root': {
                  color: '#4169FF',
                },
                '&:hover': {
                  bgcolor: '#DBEAFE',
                },
              },
              '&:hover': {
                bgcolor: '#F7FAFC',
              },
            }}
          >
            <ListItemIcon sx={{ minWidth: 40, color: '#718096' }}>{item.icon}</ListItemIcon>
            <ListItemText 
              primary={item.text} 
              primaryTypographyProps={{ 
                fontWeight: location.pathname === item.path ? 600 : 500,
                fontSize: '15px',
                color: location.pathname === item.path ? '#4169FF' : '#4A5568',
              }} 
            />
          </ListItemButton>
        ))}
      </List>

      <Box sx={{ position: 'absolute', bottom: 0, width: '100%', p: 2 }}>
        <Divider sx={{ mb: 2, borderColor: '#E2E8F0' }} />
        <ListItem
          sx={{
            borderRadius: 1.5,
            bgcolor: '#F7FAFC',
            cursor: 'pointer',
            border: '1px solid #E2E8F0',
            '&:hover': {
              bgcolor: '#EBF4FF',
            }
          }}
          onClick={handleMenuOpen}
        >
          <Avatar sx={{ width: 36, height: 36, mr: 1.5, bgcolor: '#4169FF', fontSize: '14px', fontWeight: 700 }}>
            {user?.nombre?.[0] || 'U'}
          </Avatar>
          <ListItemText
            primary={user?.nombre || user?.username || 'Usuario'}
            secondary={getRoleDisplayName(role)}
            primaryTypographyProps={{ fontWeight: 600, fontSize: '14px', color: '#1A202C' }}
            secondaryTypographyProps={{ fontSize: '12px', color: '#718096' }}
          />
        </ListItem>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'grey.50' }}>
      {/* AppBar */}
      <AppBar
        position="fixed"
        sx={{
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          ml: { sm: `${drawerWidth}px` },
          bgcolor: 'white',
          color: 'text.primary',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08)',
        }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { sm: 'none' } }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1, fontWeight: 600 }}>
            Gestión Académica
          </Typography>
        </Toolbar>
      </AppBar>

      {/* Drawer */}
      <Box
        component="nav"
        sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
      >
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: 'block', sm: 'none' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
          }}
        >
          {drawer}
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', sm: 'block' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth, border: 'none' },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>

      {/* Main content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          mt: 8,
          bgcolor: '#F5F7FA',
        }}
      >
        {children}
      </Box>

      {/* User Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        transformOrigin={{ horizontal: 'left', vertical: 'bottom' }}
        anchorOrigin={{ horizontal: 'left', vertical: 'top' }}
      >
        <MenuItem onClick={() => { navigate('/perfil'); handleMenuClose(); }}>
          <ListItemIcon><Person fontSize="small" /></ListItemIcon>
          <ListItemText>Mi Perfil</ListItemText>
        </MenuItem>
        <MenuItem onClick={() => { navigate('/configuracion'); handleMenuClose(); }}>
          <ListItemIcon><Settings fontSize="small" /></ListItemIcon>
          <ListItemText>Configuración</ListItemText>
        </MenuItem>
        <Divider />
        <MenuItem onClick={handleLogout}>
          <ListItemIcon><Logout fontSize="small" /></ListItemIcon>
          <ListItemText>Cerrar Sesión</ListItemText>
        </MenuItem>
      </Menu>
    </Box>
  );
};
