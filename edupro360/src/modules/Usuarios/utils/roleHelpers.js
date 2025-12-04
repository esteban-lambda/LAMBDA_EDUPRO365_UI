/**
 * Utilidades para manejo de roles de usuario
 * NOTA: ROLES se importa desde core/constants para evitar duplicación
 */
import { ROLES } from '../../../core';

export { ROLES };

/**
 * Obtiene el texto descriptivo del rol para mostrar en UI
 * @param {string} role - Rol del usuario
 * @returns {string}
 */
export const getRoleDisplayName = (role) => {
  const roleMap = {
    [ROLES.ADMINISTRADOR]: 'Administrador',
    [ROLES.ADMIN]: 'Administrador',
    [ROLES.DOCENTE]: 'Docente',
    [ROLES.PROFESOR]: 'Profesor',
    [ROLES.ESTUDIANTE]: 'Estudiante',
    [ROLES.SUPERUSER]: 'Super Administrador'
  };
  
  return roleMap[role?.toLowerCase()] || 'Usuario';
};

/**
 * Obtiene el rol principal del usuario desde el token decodificado
 * @param {Object} user - Usuario decodificado del JWT
 * @returns {string} - Rol del usuario
 */
export const getUserRole = (user) => {
  if (!user) return null;
  
  // El JWT puede contener el rol en diferentes campos
  const role = user.rol || user.role || user.groups?.[0] || user.grupo;
  
  if (!role) {
    // Si es superuser, retornar administrador
    if (user.is_superuser || user.isSuperuser) {
      return ROLES.ADMINISTRADOR;
    }
    // Por defecto, estudiante
    return ROLES.ESTUDIANTE;
  }
  
  return role.toLowerCase();
};

/**
 * Verifica si el usuario tiene un rol específico
 * @param {Object} user - Usuario decodificado del JWT
 * @param {string} role - Rol a verificar
 * @returns {boolean}
 */
export const hasRole = (user, role) => {
  const userRole = getUserRole(user);
  return userRole === role.toLowerCase();
};

/**
 * Verifica si el usuario es administrador (admin o superuser)
 * @param {Object} user - Usuario decodificado del JWT
 * @returns {boolean}
 */
export const isAdmin = (user) => {
  if (!user) return false;
  const role = getUserRole(user);
  return (
    role === ROLES.ADMINISTRADOR ||
    role === ROLES.ADMIN ||
    user.is_superuser ||
    user.isSuperuser ||
    user.is_staff ||
    user.isStaff
  );
};

/**
 * Verifica si el usuario es docente
 * @param {Object} user - Usuario decodificado del JWT
 * @returns {boolean}
 */
export const isDocente = (user) => {
  if (!user) return false;
  const role = getUserRole(user);
  return role === ROLES.DOCENTE || role === ROLES.PROFESOR;
};

/**
 * Verifica si el usuario es estudiante
 * @param {Object} user - Usuario decodificado del JWT
 * @returns {boolean}
 */
export const isEstudiante = (user) => {
  if (!user) return false;
  const role = getUserRole(user);
  return role === ROLES.ESTUDIANTE;
};

/**
 * Obtiene el nombre para mostrar del usuario
 * @param {Object} user - Usuario decodificado del JWT
 * @returns {string}
 */
export const getDisplayName = (user) => {
  if (!user) return 'Usuario';
  return user.nombre || user.name || user.username || 'Usuario';
};
