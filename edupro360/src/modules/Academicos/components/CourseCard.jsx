import { Card, CardContent, Typography, Box, Chip } from '@mui/material';


export const CourseCard = ({ curso }) => {
    return (
        <Card sx={{ height: '100%' }}>
            <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                    <Typography variant="h6" component="h2">
                        {curso.nombre}
                    </Typography>
                    <Chip
                        label={curso.estado}
                        color={curso.estado === 'Activo' ? 'success' : 'default'}
                        size="small"
                    />
                </Box>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                    {curso.descripcion}
                </Typography>
                <Box sx={{ mt: 2 }}>
                    <Typography variant="caption" display="block">
                        Profesor: {curso.profesor}
                    </Typography>
                    <Typography variant="caption" display="block">
                        Estudiantes: {curso.estudiantesCount}
                    </Typography>
                </Box>
            </CardContent>
        </Card>
    );
};
