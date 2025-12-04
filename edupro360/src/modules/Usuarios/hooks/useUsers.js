import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { usuariosService } from '../services/usuariosService';
import { toast } from 'react-hot-toast';

// Query para obtener todos los usuarios
export const useUsers = (params = {}) => {
  return useQuery({
    queryKey: ['usuarios', params],
    queryFn: () => usuariosService.getAll(params),
    staleTime: 5 * 60 * 1000, // 5 minutos
  });
};

// Query para obtener un usuario específico
export const useUser = (id) => {
  return useQuery({
    queryKey: ['usuario', id],
    queryFn: () => usuariosService.getById(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });
};

// Query para obtener usuarios por rol
export const useUsersByRole = (rol) => {
  return useQuery({
    queryKey: ['usuarios-rol', rol],
    queryFn: () => usuariosService.porRol(rol),
    enabled: !!rol,
    staleTime: 5 * 60 * 1000,
  });
};

// Query para obtener mi perfil
export const useMiPerfil = () => {
  return useQuery({
    queryKey: ['mi-perfil'],
    queryFn: usuariosService.miPerfil,
    staleTime: 5 * 60 * 1000,
  });
};

// Mutation para crear usuario
export const useCreateUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: usuariosService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['usuarios'] });
      toast.success('Usuario creado exitosamente');
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Error al crear usuario');
    },
  });
};

// Mutation para actualizar usuario
export const useUpdateUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }) => usuariosService.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['usuarios'] });
      queryClient.invalidateQueries({ queryKey: ['usuario', variables.id] });
      toast.success('Usuario actualizado exitosamente');
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Error al actualizar usuario');
    },
  });
};

// Mutation para eliminar usuario
export const useDeleteUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: usuariosService.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['usuarios'] });
      toast.success('Usuario eliminado exitosamente');
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Error al eliminar usuario');
    },
  });
};

// Mutation para cambiar contraseña
export const useChangePassword = () => {
  return useMutation({
    mutationFn: ({ id, data }) => usuariosService.changePassword(id, data),
    onSuccess: () => {
      toast.success('Contraseña cambiada exitosamente');
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Error al cambiar contraseña');
    },
  });
};

// Mutation para activar usuario
export const useActivarUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: usuariosService.activar,
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ['usuarios'] });
      queryClient.invalidateQueries({ queryKey: ['usuario', id] });
      toast.success('Usuario activado exitosamente');
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Error al activar usuario');
    },
  });
};

// Mutation para desactivar usuario
export const useDesactivarUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: usuariosService.desactivar,
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ['usuarios'] });
      queryClient.invalidateQueries({ queryKey: ['usuario', id] });
      toast.success('Usuario desactivado exitosamente');
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Error al desactivar usuario');
    },
  });
};

// Mutation para asignar rol
export const useAsignarRol = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, rol }) => usuariosService.asignarRol(id, rol),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['usuarios'] });
      queryClient.invalidateQueries({ queryKey: ['usuario', variables.id] });
      toast.success('Rol asignado exitosamente');
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Error al asignar rol');
    },
  });
};

// Mutation para actualizar perfil
export const useUpdatePerfil = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: usuariosService.actualizarPerfil,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['mi-perfil'] });
      toast.success('Perfil actualizado exitosamente');
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Error al actualizar perfil');
    },
  });
};
