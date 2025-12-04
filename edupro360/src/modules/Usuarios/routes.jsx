import { Route } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import { ProtectedRoute, RoleBasedRoute, LoadingSpinner, ROLES } from '../../core';

// Lazy loading de páginas
const LoginPage = lazy(() => import('./pages/LoginPage').then(m => ({ default: m.LoginPage })));
const UsersManagementPage = lazy(() => import('./pages/UsersManagementPage').then(m => ({ default: m.UsersManagementPage })));
const ProfilePage = lazy(() => import('./pages/ProfilePage').then(m => ({ default: m.ProfilePage })));

const SuspenseWrapper = ({ children }) => (
  <Suspense fallback={<LoadingSpinner />}>
    {children}
  </Suspense>
);

export const UsuariosRoutes = () => {
  return (
    <>
      {/* Rutas públicas */}
      <Route path="/login" element={<SuspenseWrapper><LoginPage /></SuspenseWrapper>} />
      
      {/* Rutas protegidas - Solo Administradores */}
      <Route
        path="/usuarios"
        element={
          <RoleBasedRoute allowedRoles={[ROLES.ADMINISTRADOR, ROLES.ADMIN]}>
            <SuspenseWrapper><UsersManagementPage /></SuspenseWrapper>
          </RoleBasedRoute>
        }
      />
      
      {/* Rutas protegidas - Todos los usuarios autenticados */}
      <Route
        path="/perfil"
        element={
          <ProtectedRoute>
            <SuspenseWrapper><ProfilePage /></SuspenseWrapper>
          </ProtectedRoute>
        }
      />
    </>
  );
};
