import { useState } from 'react';
import {
  Container,
  Box,
  Paper,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  IconButton,
  Menu,
  MenuItem,
  TextField,
  InputAdornment,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  Grid,
  Avatar,
  Alert,
  CircularProgress,
  Tooltip,
} from '@mui/material';
import {
  Add as AddIcon,
  Search as SearchIcon,
  MoreVert as MoreVertIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Block as BlockIcon,
  CheckCircle as CheckCircleIcon,
  VpnKey as VpnKeyIcon,
} from '@mui/icons-material';
import { Layout } from '@/core/components/Layout';
import { useUsers, useCreateUser, useUpdateUser, useDeleteUser } from '../hooks';
import { useAuth } from '../hooks/useAuth';

const ROLES = [
  { value: 'estudiante', label: 'Estudiante', color: 'info' },
  { value: 'docente', label: 'Docente', color: 'success' },
  { value: 'administrador', label: 'Administrador', color: 'error' },
];

const ESTADOS = [
  { value: 'activo', label: 'Activo', color: 'success' },
  { value: 'inactivo', label: 'Inactivo', color: 'default' },
  { value: 'bloqueado', label: 'Bloqueado', color: 'error' },
];

export const UsersManagementPage = () => {
  const { user: currentUser } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('todos');
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMode, setDialogMode] = useState('create'); // 'create' | 'edit'

  const { data: users, isLoading, error } = useUsers();
  const { mutate: createUser, isPending: isCreating } = useCreateUser();
  const { mutate: updateUser, isPending: isUpdating } = useUpdateUser();
  const { mutate: deleteUser, isPending: _isDeleting } = useDeleteUser();

  // Extraer el array de usuarios de la respuesta (puede ser paginada o directa)
  const usersArray = Array.isArray(users) ? users : (users?.results || []);

  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    password: '',
    rol: 'estudiante',
    codigo: '',
    telefono: '',
    estado: 'activo',
  });

  const handleMenuOpen = (event, user) => {
    setAnchorEl(event.currentTarget);
    setSelectedUser(user);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleOpenDialog = (mode, user = null) => {
    setDialogMode(mode);
    if (mode === 'edit' && user) {
      setFormData({
        nombre: user.nombre || '',
        email: user.email || '',
        password: '',
        rol: user.rol || 'estudiante',
        codigo: user.codigo || '',
        telefono: user.telefono || '',
        estado: user.estado || 'activo',
      });
      setSelectedUser(user);
    } else {
      setFormData({
        nombre: '',
        email: '',
        password: '',
        rol: 'estudiante',
        codigo: '',
        telefono: '',
        estado: 'activo',
      });
    }
    setDialogOpen(true);
    handleMenuClose();
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setSelectedUser(null);
    setFormData({
      nombre: '',
      email: '',
      password: '',
      rol: 'estudiante',
      codigo: '',
      telefono: '',
      estado: 'activo',
    });
  };

  const handleSubmit = () => {
    if (dialogMode === 'create') {
      createUser(formData, {
        onSuccess: handleCloseDialog,
      });
    } else {
      updateUser(
        { id: selectedUser.id, data: formData },
        {
          onSuccess: handleCloseDialog,
        }
      );
    }
  };

  const handleDelete = () => {
    if (window.confirm('¿Está seguro de eliminar este usuario?')) {
      deleteUser(selectedUser.id);
      handleMenuClose();
    }
  };

  const handleChangeStatus = (status) => {
    updateUser(
      { id: selectedUser.id, data: { estado: status } },
      {
        onSuccess: handleMenuClose,
      }
    );
  };

  const filteredUsers = usersArray?.filter((user) => {
    const matchesSearch =
      user.nombre?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.codigo?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === 'todos' || user.rol === roleFilter;
    return matchesSearch && matchesRole;
  }) || [];

  const getRolChipColor = (rol) => {
    return ROLES.find((r) => r.value === rol)?.color || 'default';
  };

  const getEstadoChipColor = (estado) => {
    return ESTADOS.find((e) => e.value === estado)?.color || 'default';
  };

  const getInitials = (nombre) => {
    if (!nombre) return '?';
    const parts = nombre.split(' ');
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return nombre[0].toUpperCase();
  };

  // Verificar si el usuario actual es administrador
  const isAdmin = currentUser?.rol === 'administrador';

  if (!isAdmin) {
    return (
      <Layout>
        <Container maxWidth="xl">
          <Box py={4}>
            <Alert severity="error">
              No tienes permisos para acceder a esta página. Solo los administradores pueden
              gestionar usuarios.
            </Alert>
          </Box>
        </Container>
      </Layout>
    );
  }

  if (isLoading) {
    return (
      <Layout>
        <Container maxWidth="xl">
          <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
            <CircularProgress size={60} />
          </Box>
        </Container>
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout>
        <Container maxWidth="xl">
          <Box py={4}>
            <Alert severity="error">Error al cargar usuarios: {error.message}</Alert>
          </Box>
        </Container>
      </Layout>
    );
  }

  return (
    <Layout>
      <Container maxWidth="xl">
        <Box py={4}>
          {/* Header */}
          <Box display="flex" justifyContent="space-between" alignItems="center" mb={4}>
            <Box>
              <Typography variant="h4" component="h1" fontWeight="bold" gutterBottom>
                Gestión de Usuarios
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Administra usuarios, roles y permisos del sistema
              </Typography>
            </Box>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => handleOpenDialog('create')}
            >
              Nuevo Usuario
            </Button>
          </Box>

          {/* Filtros */}
          <Paper sx={{ p: 3, mb: 3 }}>
            <Grid container spacing={2}>
              <Grid item xs={12} md={8}>
                <TextField
                  placeholder="Buscar por nombre, email o código..."
                  size="small"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchIcon />
                      </InputAdornment>
                    ),
                  }}
                  fullWidth
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <FormControl size="small" fullWidth>
                  <InputLabel>Filtrar por rol</InputLabel>
                  <Select
                    value={roleFilter}
                    label="Filtrar por rol"
                    onChange={(e) => setRoleFilter(e.target.value)}
                  >
                    <MenuItem value="todos">Todos los roles</MenuItem>
                    {ROLES.map((rol) => (
                      <MenuItem key={rol.value} value={rol.value}>
                        {rol.label}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
            </Grid>
          </Paper>

          {/* Estadísticas */}
          <Grid container spacing={2} mb={3}>
            <Grid item xs={6} md={3}>
              <Paper sx={{ p: 2, textAlign: 'center' }}>
                <Typography variant="h4" fontWeight="bold" color="primary">
                  {users?.length || 0}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Total Usuarios
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={6} md={3}>
              <Paper sx={{ p: 2, textAlign: 'center' }}>
                <Typography variant="h4" fontWeight="bold" color="info.main">
                  {usersArray?.filter((u) => u.rol === 'estudiante').length || 0}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Estudiantes
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={6} md={3}>
              <Paper sx={{ p: 2, textAlign: 'center' }}>
                <Typography variant="h4" fontWeight="bold" color="success.main">
                  {usersArray?.filter((u) => u.rol === 'docente').length || 0}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Docentes
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={6} md={3}>
              <Paper sx={{ p: 2, textAlign: 'center' }}>
                <Typography variant="h4" fontWeight="bold" color="error.main">
                  {usersArray?.filter((u) => u.rol === 'administrador').length || 0}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Administradores
                </Typography>
              </Paper>
            </Grid>
          </Grid>

          {/* Tabla de usuarios */}
          <Paper>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Usuario</TableCell>
                    <TableCell>Código</TableCell>
                    <TableCell>Email</TableCell>
                    <TableCell>Rol</TableCell>
                    <TableCell>Estado</TableCell>
                    <TableCell>Teléfono</TableCell>
                    <TableCell align="right">Acciones</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filteredUsers.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={7} align="center">
                        <Typography color="text.secondary">No se encontraron usuarios</Typography>
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredUsers.map((user) => (
                      <TableRow key={user.id} hover>
                        <TableCell>
                          <Box display="flex" alignItems="center" gap={2}>
                            <Avatar sx={{ bgcolor: 'primary.main' }}>
                              {getInitials(user.nombre)}
                            </Avatar>
                            <Box>
                              <Typography variant="body2" fontWeight="medium">
                                {user.nombre}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                ID: {user.id}
                              </Typography>
                            </Box>
                          </Box>
                        </TableCell>
                        <TableCell>{user.codigo || 'N/A'}</TableCell>
                        <TableCell>{user.email}</TableCell>
                        <TableCell>
                          <Chip
                            label={user.rol?.toUpperCase()}
                            color={getRolChipColor(user.rol)}
                            size="small"
                          />
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={user.estado?.toUpperCase()}
                            color={getEstadoChipColor(user.estado)}
                            size="small"
                          />
                        </TableCell>
                        <TableCell>{user.telefono || 'N/A'}</TableCell>
                        <TableCell align="right">
                          <IconButton size="small" onClick={(e) => handleMenuOpen(e, user)}>
                            <MoreVertIcon />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>

          {/* Menu contextual */}
          <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
            <MenuItem onClick={() => handleOpenDialog('edit', selectedUser)}>
              <EditIcon fontSize="small" sx={{ mr: 1 }} />
              Editar
            </MenuItem>
            <MenuItem onClick={() => handleChangeStatus('activo')}>
              <CheckCircleIcon fontSize="small" sx={{ mr: 1 }} />
              Activar
            </MenuItem>
            <MenuItem onClick={() => handleChangeStatus('bloqueado')}>
              <BlockIcon fontSize="small" sx={{ mr: 1 }} />
              Bloquear
            </MenuItem>
            <MenuItem onClick={handleDelete}>
              <DeleteIcon fontSize="small" sx={{ mr: 1 }} />
              Eliminar
            </MenuItem>
          </Menu>

          {/* Dialog de crear/editar */}
          <Dialog open={dialogOpen} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
            <DialogTitle>
              {dialogMode === 'create' ? 'Crear Nuevo Usuario' : 'Editar Usuario'}
            </DialogTitle>
            <DialogContent>
              <Box pt={2}>
                <Grid container spacing={2}>
                  <Grid item xs={12}>
                    <TextField
                      label="Nombre completo"
                      value={formData.nombre}
                      onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                      fullWidth
                      required
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      label="Email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      fullWidth
                      required
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      label="Código"
                      value={formData.codigo}
                      onChange={(e) => setFormData({ ...formData, codigo: e.target.value })}
                      fullWidth
                    />
                  </Grid>
                  {dialogMode === 'create' && (
                    <Grid item xs={12}>
                      <TextField
                        label="Contraseña"
                        type="password"
                        value={formData.password}
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        fullWidth
                        required
                        helperText="Mínimo 8 caracteres"
                      />
                    </Grid>
                  )}
                  <Grid item xs={12} sm={6}>
                    <FormControl fullWidth required>
                      <InputLabel>Rol</InputLabel>
                      <Select
                        value={formData.rol}
                        label="Rol"
                        onChange={(e) => setFormData({ ...formData, rol: e.target.value })}
                      >
                        {ROLES.map((rol) => (
                          <MenuItem key={rol.value} value={rol.value}>
                            {rol.label}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <FormControl fullWidth>
                      <InputLabel>Estado</InputLabel>
                      <Select
                        value={formData.estado}
                        label="Estado"
                        onChange={(e) => setFormData({ ...formData, estado: e.target.value })}
                      >
                        {ESTADOS.map((estado) => (
                          <MenuItem key={estado.value} value={estado.value}>
                            {estado.label}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      label="Teléfono"
                      value={formData.telefono}
                      onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                      fullWidth
                    />
                  </Grid>
                </Grid>
              </Box>
            </DialogContent>
            <DialogActions>
              <Button onClick={handleCloseDialog}>Cancelar</Button>
              <Button
                onClick={handleSubmit}
                variant="contained"
                disabled={isCreating || isUpdating}
              >
                {dialogMode === 'create'
                  ? isCreating
                    ? 'Creando...'
                    : 'Crear Usuario'
                  : isUpdating
                  ? 'Guardando...'
                  : 'Guardar Cambios'}
              </Button>
            </DialogActions>
          </Dialog>
        </Box>
      </Container>
    </Layout>
  );
};
