import { Route } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import { ProtectedRoute, RoleBasedRoute, LoadingSpinner, ROLES } from '../../core';

// Lazy loading de páginas
const DashboardPage = lazy(() => import('./pages/DashboardPage').then(m => ({ default: m.DashboardPage })));
const CoursesPage = lazy(() => import('./pages/CoursesPage').then(m => ({ default: m.CoursesPage })));
const CourseDetailPage = lazy(() => import('./pages/CourseDetailPage').then(m => ({ default: m.CourseDetailPage })));
const TasksPage = lazy(() => import('./pages/TasksPage').then(m => ({ default: m.TasksPage })));
const TaskDetailPage = lazy(() => import('./pages/TaskDetailPage').then(m => ({ default: m.TaskDetailPage })));
const GradesPage = lazy(() => import('./pages/GradesPage').then(m => ({ default: m.GradesPage })));
const SubmissionsPage = lazy(() => import('./pages/SubmissionsPage').then(m => ({ default: m.SubmissionsPage })));
const ProgressPage = lazy(() => import('./pages/ProgressPage').then(m => ({ default: m.ProgressPage })));
const ReportsPage = lazy(() => import('./pages/ReportsPage').then(m => ({ default: m.ReportsPage })));

const SuspenseWrapper = ({ children }) => (
  <Suspense fallback={<LoadingSpinner />}>
    {children}
  </Suspense>
);

export const AcademicosRoutes = () => {
  return (
    <>
      {/* Dashboard - Todos los roles autenticados */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <SuspenseWrapper><DashboardPage /></SuspenseWrapper>
          </ProtectedRoute>
        }
      />
      
      {/* Cursos/Asignaturas - Todos los roles */}
      <Route
        path="/cursos"
        element={
          <ProtectedRoute>
            <SuspenseWrapper><CoursesPage /></SuspenseWrapper>
          </ProtectedRoute>
        }
      />
      <Route
        path="/cursos/:id"
        element={
          <ProtectedRoute>
            <SuspenseWrapper><CourseDetailPage /></SuspenseWrapper>
          </ProtectedRoute>
        }
      />
      
      {/* Tareas - Todos los roles (con vistas diferentes por rol) */}
      <Route
        path="/tareas"
        element={
          <ProtectedRoute>
            <SuspenseWrapper><TasksPage /></SuspenseWrapper>
          </ProtectedRoute>
        }
      />
      <Route
        path="/tareas/:id"
        element={
          <ProtectedRoute>
            <SuspenseWrapper><TaskDetailPage /></SuspenseWrapper>
          </ProtectedRoute>
        }
      />
      
      {/* Calificaciones - Estudiantes y Docentes */}
      <Route
        path="/calificaciones"
        element={
          <ProtectedRoute allowedRoles={[ROLES.ESTUDIANTE, ROLES.DOCENTE, ROLES.PROFESOR]}>
            <SuspenseWrapper><GradesPage /></SuspenseWrapper>
          </ProtectedRoute>
        }
      />
      
      {/* Entregas - Todos los roles */}
      <Route
        path="/entregas"
        element={
          <ProtectedRoute>
            <SuspenseWrapper><SubmissionsPage /></SuspenseWrapper>
          </ProtectedRoute>
        }
      />
      
      {/* Progreso - Solo Estudiantes */}
      <Route
        path="/progreso"
        element={
          <ProtectedRoute allowedRoles={[ROLES.ESTUDIANTE]}>
            <SuspenseWrapper><ProgressPage /></SuspenseWrapper>
          </ProtectedRoute>
        }
      />
      
      {/* Reportes - Administradores y Docentes */}
      <Route
        path="/reportes"
        element={
          <RoleBasedRoute allowedRoles={[ROLES.DOCENTE, ROLES.PROFESOR]}>
            <SuspenseWrapper><ReportsPage /></SuspenseWrapper>
          </RoleBasedRoute>
        }
      />
    </>
  );
};
