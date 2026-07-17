import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">Biblioteca App</h1>
          <div className="flex items-center space-x-4">
            <span className="text-gray-700">Bienvenido, {user?.nombre}</span>
            <button
              onClick={logout}
              className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
            >
              Cerrar Sesión
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold mb-4">Sistema de Gestión de Eventos</h2>
          <p className="text-gray-600 mb-4">
            Bienvenido al sistema de gestión de eventos. Aquí podrás:
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-600">
            <li>Consultar eventos disponibles</li>
            <li>Registrarte a eventos</li>
            <li>Ver el estado de tus inscripciones</li>
            <li>Consultar disponibilidad de cupos</li>
          </ul>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-bold mb-2">Eventos Disponibles</h3>
            <p className="text-gray-600">Consulta los eventos con cupos disponibles</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-bold mb-2">Mis Inscripciones</h3>
            <p className="text-gray-600">Gestiona tus inscripciones a eventos</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-bold mb-2">Resumen de Ocupación</h3>
            <p className="text-gray-600">Visualiza el estado de ocupación de los eventos</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
