import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import EventsList from './pages/EventsList';
import EventForm from './pages/EventForm';
import MyRegistrations from './pages/MyRegistrations';
import EventsSummary from './pages/EventsSummary';
import AvailableEvents from './pages/AvailableEvents';
import FullEvents from './pages/FullEvents';
import MainLayout from './components/MainLayout';

const ProtectedRoute = ({ children }) => {
  const { token } = useAuth();
  if (!token) {
    return <Navigate to="/login" />;
  }
  return children;
};

const PublicRoute = ({ children }) => {
  const { token } = useAuth();
  if (token) {
    return <Navigate to="/" />;
  }
  return children;
};

function AppContent() {
  const navigate = useNavigate();

  return (
    <Routes>
      <Route path="/login" element={
        <PublicRoute>
          <Login />
        </PublicRoute>
      } />
      <Route path="/register" element={
        <PublicRoute>
          <Register />
        </PublicRoute>
      } />
      <Route path="/" element={
        <ProtectedRoute>
          <MainLayout title="Dashboard">
            <Home />
          </MainLayout>
        </ProtectedRoute>
      } />
      <Route path="/events" element={
        <ProtectedRoute>
          <MainLayout title="Eventos" onAddClick={() => navigate('/events/new')}>
            <EventsList />
          </MainLayout>
        </ProtectedRoute>
      } />
      <Route path="/events/new" element={
        <ProtectedRoute>
          <MainLayout title="Nuevo Evento">
            <EventForm />
          </MainLayout>
        </ProtectedRoute>
      } />
      <Route path="/events/:id/edit" element={
        <ProtectedRoute>
          <MainLayout title="Editar Evento">
            <EventForm />
          </MainLayout>
        </ProtectedRoute>
      } />
      <Route path="/registrations" element={
        <ProtectedRoute>
          <MainLayout title="Mis Inscripciones">
            <MyRegistrations />
          </MainLayout>
        </ProtectedRoute>
      } />
      <Route path="/summary" element={
        <ProtectedRoute>
          <MainLayout title="Resumen de Ocupación">
            <EventsSummary />
          </MainLayout>
        </ProtectedRoute>
      } />
      <Route path="/available-events" element={
        <ProtectedRoute>
          <MainLayout title="Eventos Disponibles">
            <AvailableEvents />
          </MainLayout>
        </ProtectedRoute>
      } />
      <Route path="/full-events" element={
        <ProtectedRoute>
          <MainLayout title="Eventos Completos">
            <FullEvents />
          </MainLayout>
        </ProtectedRoute>
      } />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}

export default App;
