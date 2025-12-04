import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { asignaturasService } from '../services/asignaturasService';
import { toast } from 'react-hot-toast';

// Query para obtener todas las asignaturas
export const useAsignaturas = (params = {}) => {
  return useQuery({
    queryKey: ['asignaturas', params],
    queryFn: () => asignaturasService.getAll(params),
    staleTime: 5 * 60 * 1000, // 5 minutos
  });
};

// Query para obtener mis asignaturas
export const useMisAsignaturas = (params = {}) => {
  return useQuery({
    queryKey: ['mis-asignaturas', params],
    queryFn: () => asignaturasService.getMisAsignaturas(params),
    staleTime: 5 * 60 * 1000,
  });
};

// Query para obtener una asignatura específica
export const useAsignatura = (id) => {
  return useQuery({
    queryKey: ['asignatura', id],
    queryFn: () => asignaturasService.getById(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });
};

// Mutation para crear asignatura
export const useCreateAsignatura = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: asignaturasService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['asignaturas'] });
      queryClient.invalidateQueries({ queryKey: ['mis-asignaturas'] });
      toast.success('Asignatura creada exitosamente');
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Error al crear asignatura');
    },
  });
};

// Mutation para actualizar asignatura
export const useUpdateAsignatura = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }) => asignaturasService.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['asignaturas'] });
      queryClient.invalidateQueries({ queryKey: ['mis-asignaturas'] });
      queryClient.invalidateQueries({ queryKey: ['asignatura', variables.id] });
      toast.success('Asignatura actualizada exitosamente');
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Error al actualizar asignatura');
    },
  });
};

// Mutation para asignar docente
export const useAsignarDocente = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, docenteId }) => asignaturasService.asignarDocente(id, docenteId),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['asignaturas'] });
      queryClient.invalidateQueries({ queryKey: ['mis-asignaturas'] });
      queryClient.invalidateQueries({ queryKey: ['asignatura', variables.id] });
      toast.success('Docente asignado exitosamente');
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Error al asignar docente');
    },
  });
};

// Mutation para activar asignatura
export const useActivarAsignatura = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: asignaturasService.activar,
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ['asignaturas'] });
      queryClient.invalidateQueries({ queryKey: ['mis-asignaturas'] });
      queryClient.invalidateQueries({ queryKey: ['asignatura', id] });
      toast.success('Asignatura activada exitosamente');
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Error al activar asignatura');
    },
  });
};

// Mutation para desactivar asignatura
export const useDesactivarAsignatura = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: asignaturasService.desactivar,
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ['asignaturas'] });
      queryClient.invalidateQueries({ queryKey: ['mis-asignaturas'] });
      queryClient.invalidateQueries({ queryKey: ['asignatura', id] });
      toast.success('Asignatura desactivada exitosamente');
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Error al desactivar asignatura');
    },
  });
};

// Mutation para cambiar estado
export const useCambiarEstadoAsignatura = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, estado }) => asignaturasService.cambiarEstado(id, estado),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['asignaturas'] });
      queryClient.invalidateQueries({ queryKey: ['mis-asignaturas'] });
      queryClient.invalidateQueries({ queryKey: ['asignatura', variables.id] });
      toast.success('Estado actualizado exitosamente');
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Error al cambiar estado');
    },
  });
};

// Mutation para eliminar asignatura
export const useDeleteAsignatura = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: asignaturasService.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['asignaturas'] });
      queryClient.invalidateQueries({ queryKey: ['mis-asignaturas'] });
      toast.success('Asignatura eliminada exitosamente');
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Error al eliminar asignatura');
    },
  });
};
