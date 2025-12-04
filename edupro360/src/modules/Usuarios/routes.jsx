import { Route } from 'react-router-dom';
import { LoginPage } from './pages/LoginPage';
import { UsersManagementPage } from './pages/UsersManagementPage';
import { ProfilePage } from './pages/ProfilePage';
import { ProtectedRoute, RoleBasedRoute, ROLES } from '../../core';

export const UsuariosRoutes = () => {
  return (
    <>
      <Route path="/login" element={<LoginPage />} />
      <Route
        path="/usuarios"
        element={
          <RoleBasedRoute allowedRoles={[ROLES.ADMINISTRADOR]}>
            <UsersManagementPage />
          </RoleBasedRoute>
        }
      />
      <Route
        path="/perfil"
        element={
          <ProtectedRoute>
            <ProfilePage />
          </ProtectedRoute>
        }
      />
    </>
  );
};
