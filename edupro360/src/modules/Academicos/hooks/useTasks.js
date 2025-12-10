import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { tareasService } from '../services/tareasService';
import { toast } from 'react-hot-toast';
import { useAuth } from '../../Usuarios/hooks/useAuth';

export const useTasks = (params = {}) => {
  const { isAdmin, user } = useAuth();

  return useQuery({
    queryKey: ['tareas', params, isAdmin, user?.user_id],
    queryFn: async () => {
      // Administradores ven todas las tareas
      if (isAdmin) {
        return tareasService.getTareas(params);
      }
      
      // Docentes y estudiantes ven solo sus tareas
      // El backend ya filtra según el usuario autenticado
      return tareasService.getMisTareas(params);
    },
  });
};

export const useTask = (id) => {
  return useQuery({
    queryKey: ['tarea', id],
    queryFn: () => tareasService.getTarea(id),
    enabled: !!id,
  });
};

export const useCreateTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: tareasService.createTarea,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tareas'] });
      toast.success('Tarea creada exitosamente');
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Error al crear la tarea');
    },
  });
};

// Alias para compatibilidad
export const useCreateTarea = useCreateTask;

export const useUpdateTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }) => tareasService.updateTarea(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['tareas'] });
      queryClient.invalidateQueries({ queryKey: ['tarea', variables.id] });
      toast.success('Tarea actualizada exitosamente');
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Error al actualizar la tarea');
    },
  });
};

// Alias para compatibilidad
export const useUpdateTarea = useUpdateTask;

export const useDeleteTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: tareasService.deleteTarea,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tareas'] });
      toast.success('Tarea eliminada exitosamente');
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Error al eliminar la tarea');
    },
  });
};

// Alias para compatibilidad
export const useDeleteTarea = useDeleteTask;

export const usePublishTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: tareasService.publicarTarea,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tareas'] });
      toast.success('Tarea publicada exitosamente');
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Error al publicar la tarea');
    },
  });
};

// Alias para compatibilidad
export const usePublicarTarea = usePublishTask;

export const useCloseTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: tareasService.cerrarTarea,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tareas'] });
      toast.success('Tarea cerrada exitosamente');
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Error al cerrar la tarea');
    },
  });
};

// Alias para compatibilidad
export const useCerrarTarea = useCloseTask;

export const useEntregarTarea = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ tareaId, entregaData }) => tareasService.entregarTarea(tareaId, entregaData),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['tarea', variables.tareaId] });
      toast.success('Tarea entregada exitosamente');
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Error al entregar la tarea');
    },
  });
};
