import { api } from '../../../core';

export const dashboardService = {
  // Obtener resumen general del dashboard
  getResumen: async () => {
    const { data } = await api.get('/academicos/analytics/dashboard/');
    return data;
  },

  // Obtener próximas tareas/entregas
  getProximasEntregas: async () => {
    const { data } = await api.get('/academicos/tareas/mis-tareas/', {
      params: {
        estado: 'publicada',
        ordering: 'fecha_vencimiento',
      },
    });
    return data;
  },

  // Obtener calificaciones recientes
  getCalificacionesRecientes: async (limit = 5) => {
    const { data } = await api.get('/academicos/calificaciones/mis-calificaciones/', {
      params: {
        ordering: '-fecha_calificacion',
        tamano_pagina: limit,
      },
    });
    return data;
  },

  // Obtener progreso por asignaturas
  getProgresoPorAsignatura: async () => {
    const { data } = await api.get('/academicos/notas-acumuladas/mi-progreso/');
    return data;
  },

  // Obtener estadísticas generales del estudiante
  getEstadisticasEstudiante: async () => {
    const { data } = await api.get('/academicos/analytics/distribucion-global/');
    return data;
  },
};
