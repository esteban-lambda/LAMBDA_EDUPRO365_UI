import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './modules/Usuarios';
import { UsuariosRoutes } from './modules/Usuarios';
import { AcademicosRoutes } from './modules/Academicos';

function App() {
  return (
    <AuthProvider>
      <Routes>
        {/* Cada módulo maneja sus propias rutas */}
        {UsuariosRoutes()}
        {AcademicosRoutes()}
        
        {/* Ruta por defecto */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        
        {/* Ruta 404 */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </AuthProvider>
  );
}

export default App;
