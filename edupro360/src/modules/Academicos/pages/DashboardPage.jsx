import { Box, Grid, Card, CardContent, Typography, Avatar, LinearProgress, Chip, IconButton, List, ListItem, ListItemText, ListItemAvatar, Divider } from '@mui/material';
import { Assignment, TrendingUp, CheckCircle, Schedule, ArrowForward, Warning } from '@mui/icons-material';
import { Layout } from '../../../core';
import { useNavigate } from 'react-router-dom';

// StatCard component - Tarjeta de estadística
const StatCard = ({ title, value, icon, color, subtitle }) => (
  <Card sx={{ height: '100%', transition: 'transform 0.2s', '&:hover': { transform: 'translateY(-4px)', boxShadow: 3 } }}>
    <CardContent>
      <Box display="flex" justifyContent="space-between" alignItems="flex-start">
        <Box>
          <Typography color="textSecondary" variant="body2" sx={{ mb: 1 }}>
            {title}
          </Typography>
          <Typography variant="h4" fontWeight="bold" color={color}>
            {value}
          </Typography>
          {subtitle && (
            <Typography variant="caption" color="textSecondary">
              {subtitle}
            </Typography>
          )}
        </Box>
        <Avatar sx={{ bgcolor: `${color}.lighter`, color: `${color}.main` }}>
          {icon}
        </Avatar>
      </Box>
    </CardContent>
  </Card>
);

export const DashboardPage = () => {
  const navigate = useNavigate();

  // Simulación de datos - reemplazar con llamadas reales
  const stats = {
    tareasActivas: 5,
    tareasPendientes: 3,
    promedioGeneral: 85,
    proximasEntregas: 2,
  };

  const proximasTareas = [
    { id: 1, titulo: 'Proyecto Final React', asignatura: 'Desarrollo Web', fecha: '2025-12-10', estado: 'pendiente' },
    { id: 2, titulo: 'Examen Parcial', asignatura: 'Matemáticas', fecha: '2025-12-08', estado: 'urgente' },
    { id: 3, titulo: 'Ensayo Crítico', asignatura: 'Literatura', fecha: '2025-12-15', estado: 'pendiente' },
  ];

  const calificacionesRecientes = [
    { id: 1, tarea: 'Quiz Semana 10', asignatura: 'Historia', nota: 92, fecha: '2025-12-03' },
    { id: 2, tarea: 'Taller Práctico', asignatura: 'Programación', nota: 88, fecha: '2025-12-02' },
    { id: 3, tarea: 'Exposición Oral', asignatura: 'Inglés', nota: 95, fecha: '2025-12-01' },
  ];

  return (
    <Layout>
      <Box>
        {/* Header */}
        <Box mb={3}>
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            Dashboard
          </Typography>
          <Typography color="textSecondary">
            Bienvenido de vuelta, aquí está tu resumen académico
          </Typography>
        </Box>

        {/* Stats Cards */}
        <Grid container spacing={3} mb={4}>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard
              title="Tareas Activas"
              value={stats.tareasActivas}
              icon={<Assignment />}
              color="primary.main"
              subtitle="En curso"
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard
              title="Pendientes"
              value={stats.tareasPendientes}
              icon={<Schedule />}
              color="warning.main"
              subtitle="Por entregar"
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard
              title="Promedio"
              value={`${stats.promedioGeneral}%`}
              icon={<TrendingUp />}
              color="success.main"
              subtitle="General"
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard
              title="Próximas Entregas"
              value={stats.proximasEntregas}
              icon={<Warning />}
              color="error.main"
              subtitle="Esta semana"
            />
          </Grid>
        </Grid>

        <Grid container spacing={3}>
          {/* Próximas Tareas */}
          <Grid item xs={12} md={8}>
            <Card>
              <CardContent>
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                  <Typography variant="h6" fontWeight="bold">
                    Próximas Tareas
                  </Typography>
                  <IconButton size="small" onClick={() => navigate('/tareas')}>
                    <ArrowForward />
                  </IconButton>
                </Box>
                <List disablePadding>
                  {proximasTareas.map((tarea, index) => (
                    <Box key={tarea.id}>
                      {index > 0 && <Divider />}
                      <ListItem
                        sx={{
                          cursor: 'pointer',
                          '&:hover': { bgcolor: 'action.hover' },
                          borderRadius: 1,
                        }}
                        onClick={() => navigate(`/tareas/${tarea.id}`)}
                      >
                        <ListItemAvatar>
                          <Avatar sx={{ bgcolor: tarea.estado === 'urgente' ? 'error.main' : 'primary.main' }}>
                            <Assignment />
                          </Avatar>
                        </ListItemAvatar>
                        <ListItemText
                          primary={
                            <Box display="flex" alignItems="center" gap={1}>
                              <Typography fontWeight={600}>{tarea.titulo}</Typography>
                              {tarea.estado === 'urgente' && (
                                <Chip label="Urgente" size="small" color="error" />
                              )}
                            </Box>
                          }
                          secondary={
                            <Typography variant="body2" color="textSecondary">
                              {tarea.asignatura} • Vence: {new Date(tarea.fecha).toLocaleDateString('es-ES')}
                            </Typography>
                          }
                        />
                        <IconButton>
                          <ArrowForward />
                        </IconButton>
                      </ListItem>
                    </Box>
                  ))}
                </List>
              </CardContent>
            </Card>
          </Grid>

          {/* Calificaciones Recientes */}
          <Grid item xs={12} md={4}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                  <Typography variant="h6" fontWeight="bold">
                    Calificaciones Recientes
                  </Typography>
                  <IconButton size="small" onClick={() => navigate('/calificaciones')}>
                    <ArrowForward />
                  </IconButton>
                </Box>
                <List disablePadding>
                  {calificacionesRecientes.map((cal, index) => (
                    <Box key={cal.id}>
                      {index > 0 && <Divider sx={{ my: 1 }} />}
                      <ListItem disablePadding sx={{ mb: 1 }}>
                        <ListItemAvatar>
                          <Avatar
                            sx={{
                              bgcolor: cal.nota >= 90 ? 'success.main' : cal.nota >= 70 ? 'warning.main' : 'error.main',
                              width: 40,
                              height: 40,
                              fontWeight: 'bold',
                            }}
                          >
                            {cal.nota}
                          </Avatar>
                        </ListItemAvatar>
                        <ListItemText
                          primary={
                            <Typography variant="body2" fontWeight={600}>
                              {cal.tarea}
                            </Typography>
                          }
                          secondary={
                            <Typography variant="caption" color="textSecondary">
                              {cal.asignatura}
                            </Typography>
                          }
                        />
                      </ListItem>
                    </Box>
                  ))}
                </List>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Progreso por Asignatura */}
        <Grid container spacing={3} mt={1}>
          <Grid item xs={12}>
            <Card>
              <CardContent>
                <Typography variant="h6" fontWeight="bold" mb={3}>
                  Progreso por Asignatura
                </Typography>
                <Grid container spacing={3}>
                  {[
                    { nombre: 'Desarrollo Web', progreso: 85, color: 'primary' },
                    { nombre: 'Matemáticas', progreso: 72, color: 'warning' },
                    { nombre: 'Literatura', progreso: 90, color: 'success' },
                    { nombre: 'Historia', progreso: 88, color: 'info' },
                  ].map((asignatura) => (
                    <Grid item xs={12} sm={6} md={3} key={asignatura.nombre}>
                      <Box>
                        <Box display="flex" justifyContent="space-between" mb={1}>
                          <Typography variant="body2" fontWeight={600}>
                            {asignatura.nombre}
                          </Typography>
                          <Typography variant="body2" color="textSecondary">
                            {asignatura.progreso}%
                          </Typography>
                        </Box>
                        <LinearProgress
                          variant="determinate"
                          value={asignatura.progreso}
                          color={asignatura.color}
                          sx={{ height: 8, borderRadius: 4 }}
                        />
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </Layout>
  );
};
