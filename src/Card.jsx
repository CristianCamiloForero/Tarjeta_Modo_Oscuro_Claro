import { useState } from 'react';

export default function Card() {
  const [darkMode, setDarkMode] = useState(false);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
    console.log("Cambiando tema a:", darkMode ? "Claro" : "Oscuro");
  };

  return (
    <div className={`max-w-sm mx-auto p-6 shadow-md rounded-lg transition-colors duration-300 ${darkMode ? 'bg-gray-900' : 'bg-gray-200'}`}>
      <img
        className="rounded-full w-32 h-32 mx-auto mt-5"
        src="https://i.pravatar.cc/150?img=7"
        alt="avatar"
      />
      <h2 className={`mt-4 text-2xl font-semibold text-center transition-colors duration-300 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
        SEBASTIAN LOPEZ
      </h2>
      <p className={`mt-2 text-center transition-colors duration-300 ${darkMode ? 'text-gray-300' : 'text-gray-800'}`}>
        Desarrollador Backend especializado en desarrollo de APIs con Python
      </p>
      <button
        onClick={toggleTheme}
        className={`mt-4 px-4 py-2 rounded transition-colors duration-300 ${darkMode ? 'bg-gray-100 text-gray-900 hover:bg-gray-200' : 'bg-gray-800 text-white hover:bg-gray-700'}`}
      >
        Cambiar tema
      </button>
    </div>
  );
}
