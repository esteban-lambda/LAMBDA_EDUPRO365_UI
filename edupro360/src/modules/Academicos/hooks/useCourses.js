import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { cursosService } from '../services/cursosService';
import { asignaturasService } from '../services/asignaturasService';
import { toast } from 'react-hot-toast';
import { useAuth } from '../../Usuarios';

export const useCourses = (params = {}) => {
  const { isAdmin, isDocente, isEstudiante } = useAuth();

  return useQuery({
    queryKey: ['cursos', params, isAdmin, isDocente],
    queryFn: async () => {
      // Si es admin, obtener todas las asignaturas
      if (isAdmin) {
        return asignaturasService.getAll(params);
      }
      // Si es docente o estudiante, obtener solo sus asignaturas
      return asignaturasService.getMisAsignaturas(params);
    },
  });
};

export const useCourse = (id) => {
  return useQuery({
    queryKey: ['curso', id],
    queryFn: () => cursosService.getCurso(id),
    enabled: !!id,
  });
};

export const useCreateCourse = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: cursosService.createCurso,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cursos'] });
      toast.success('Curso creado exitosamente');
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Error al crear el curso');
    },
  });
};

export const useUpdateCourse = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }) => cursosService.updateCurso(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['cursos'] });
      queryClient.invalidateQueries({ queryKey: ['curso', variables.id] });
      toast.success('Curso actualizado exitosamente');
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Error al actualizar el curso');
    },
  });
};
