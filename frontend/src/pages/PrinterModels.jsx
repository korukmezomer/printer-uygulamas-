import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { Eye, Edit, Trash2 } from 'lucide-react';
import api from '../services/api';

const PrinterModels = () => {
  const [printerModels, setPrinterModels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchPrinterModels();
  }, []);

  const fetchPrinterModels = async () => {
    try {
      setLoading(true);
      console.log('Fetching printer models...');
      const response = await api.get('/printermodel');
      console.log('Full API Response:', response);
      console.log('API Response Data:', response.data);
      console.log('Response Data Type:', typeof response.data);
      console.log('Response Data Keys:', Object.keys(response.data || {}));
      
      // API response'unun yapısını kontrol et
      if (response.data?.success && response.data?.data) {
        console.log('Setting printer models from data.data:', response.data.data);
        console.log('Data.data length:', response.data.data?.length);
        setPrinterModels(response.data.data);
      } else if (Array.isArray(response.data)) {
        console.log('Setting printer models from array:', response.data);
        console.log('Array length:', response.data.length);
        setPrinterModels(response.data);
      } else {
        console.error('Unexpected printer model data format:', response.data);
        setPrinterModels([]);
      }
    } catch (error) {
      console.error('Error fetching printer models:', error);
      console.error('Error response:', error.response);
      toast.error('Yazıcı modelleri yüklenirken hata oluştu');
      setPrinterModels([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Bu yazıcı modelini silmek istediğinizden emin misiniz?')) {
      return;
    }

    try {
      await api.delete(`/printermodel/${id}`);
      toast.success('Yazıcı modeli başarıyla silindi');
      fetchPrinterModels();
    } catch (error) {
      console.error('Error deleting printer model:', error);
      toast.error('Yazıcı modeli silinirken hata oluştu');
    }
  };

  const filteredPrinterModels = printerModels.filter(model =>
    model.model?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    model.brand?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    model.description?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Yazıcı Modelleri</h1>
        <Link
          to="/add-printer-model"
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
        >
          Yazıcı Modeli Ekle
        </Link>
      </div>

      {/* Search */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
              Yazıcı Modellerini Ara
            </label>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
                          placeholder="İsim, marka veya açıklama ile ara..."
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-4">
        <p className="text-sm text-gray-600">
          {filteredPrinterModels.length} / {printerModels.length} yazıcı modeli gösteriliyor
        </p>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Model
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Marka
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tür
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Özellikler
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  İşlemler
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredPrinterModels.map((model) => (
                <tr key={model.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      {model.model}
                    </div>
                    <div className="text-sm text-gray-500">
                      {model.description}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {model.brand}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {model.isColor ? 'Renkli' : 'Siyah-Beyaz'}
                    </div>
                    <div className="text-sm text-gray-500">
                      {model.isNetwork ? 'Ağ' : 'Yerel'} • {model.isWireless ? 'Kablosuz' : 'Kablolu'}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {model.averageLifetimePages?.toLocaleString()} sayfa
                    </div>
                    <div className="text-sm text-gray-500">
                      {model.averageTonerCost?.toFixed(2)} ₺/toner
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <Link
                        to={`/printer-model/${model.id}`}
                        className="text-primary-600 hover:text-primary-900"
                      >
                        <Eye className="h-4 w-4" />
                      </Link>
                      <Link
                        to={`/edit-printer-model/${model.id}`}
                        className="text-blue-600 hover:text-blue-900"
                      >
                        <Edit className="h-4 w-4" />
                      </Link>
                      <button
                        onClick={() => handleDelete(model.id)}
                        className="text-red-600 hover:text-red-900"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredPrinterModels.length === 0 && (
          <div className="text-center py-8">
            <p className="text-gray-500">No printer models found.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PrinterModels; 