import React from 'react';
import { Link } from 'react-router-dom';
import { Printer, Home, LogIn, UserPlus } from 'lucide-react';

const PublicLayout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Printer className="h-8 w-8 text-primary-600 mr-3" />
              <Link to="/" className="text-xl font-bold text-gray-900">
                Yazıcı Yönetim Sistemi
              </Link>
            </div>
            <nav className="flex space-x-8">
              <Link 
                to="/" 
                className="flex items-center text-gray-600 hover:text-primary-600 transition-colors"
              >
                <Home className="h-5 w-5 mr-1" />
                Ana Sayfa
              </Link>
              <Link 
                to="/login" 
                className="flex items-center text-gray-600 hover:text-primary-600 transition-colors"
              >
                <LogIn className="h-5 w-5 mr-1" />
                Giriş
              </Link>
              <Link 
                to="/register" 
                className="flex items-center text-gray-600 hover:text-primary-600 transition-colors"
              >
                <UserPlus className="h-5 w-5 mr-1" />
                Kayıt Ol
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">Yazıcı Yönetim Sistemi</h3>
              <p className="text-gray-300">
                Organizasyonlar için verimli yazıcı yönetimi ve bakım takip sistemi.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Özellikler</h3>
              <ul className="text-gray-300 space-y-2">
                <li>• Yazıcı Ataması</li>
                <li>• Bakım Takibi</li>
                <li>• Yedek Parça Yönetimi</li>
                <li>• Maliyet Analizi</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">İletişim</h3>
              <p className="text-gray-300">
                Destek ve sorularınız için lütfen sistem yöneticinizle iletişime geçin.
              </p>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-300">
            <p>&copy; 2024 Yazıcı Yönetim Sistemi. Tüm hakları saklıdır.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PublicLayout; 