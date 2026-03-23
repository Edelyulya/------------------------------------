import { Link } from "react-router";

export function VariantSelector() {
  return (
    <div style={{ backgroundColor: '#0f0a1f' }} className="min-h-screen w-full flex items-center justify-center p-6">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-2" style={{ color: '#f3ff84' }}>
            Edel Way Fit
          </h1>
          <p className="text-lg mb-8" style={{ color: '#ffffff' }}>
            Выберите вариант дизайна
          </p>
        </div>
        
        <div className="space-y-4">
          <Link
            to="/variant1"
            className="block w-full p-6 rounded-2xl text-center transition-all hover:scale-105"
            style={{ backgroundColor: '#4e0d87', color: '#f3ff84' }}
          >
            <h2 className="text-2xl font-bold mb-2">Вариант 1</h2>
            <p className="text-sm opacity-90">Минималистичный и элегантный</p>
          </Link>
          
          <Link
            to="/variant2"
            className="block w-full p-6 rounded-2xl text-center transition-all hover:scale-105"
            style={{ backgroundColor: '#4e0d87', color: '#f3ff84' }}
          >
            <h2 className="text-2xl font-bold mb-2">Вариант 2</h2>
            <p className="text-sm opacity-90">Премиум с градиентами</p>
          </Link>
          
          <Link
            to="/variant3"
            className="block w-full p-6 rounded-2xl text-center transition-all hover:scale-105"
            style={{ backgroundColor: '#4e0d87', color: '#f3ff84' }}
          >
            <h2 className="text-2xl font-bold mb-2">Вариант 3</h2>
            <p className="text-sm opacity-90">Современный и яркий</p>
          </Link>
          
          <Link
            to="/variant4"
            className="block w-full p-6 rounded-2xl text-center transition-all hover:scale-105"
            style={{ backgroundColor: '#4e0d87', color: '#f3ff84' }}
          >
            <h2 className="text-2xl font-bold mb-2">Вариант 4</h2>
            <p className="text-sm opacity-90">Компактный и функциональный</p>
          </Link>
        </div>
      </div>
    </div>
  );
}
