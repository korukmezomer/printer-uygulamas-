import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Plus, 
  Search, 
  Filter, 
  Eye, 
  Edit, 
  Trash2, 
  Droplets,
  CheckCircle,
  Clock,
  AlertTriangle
} from 'lucide-react';
import { tonerUsageApi } from '../services/api';
import toast from 'react-hot-toast';

const TonerUsage = () => {
  const [tonerUsages, setTonerUsages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [brandFilter, setBrandFilter] = useState('all');

  useEffect(() => {
    fetchTonerUsages();
  }, []);

  const fetchTonerUsages = async () => {
    try {
      setLoading(true);
      const response = await tonerUsageApi.getAll();
      console.log('TonerUsage API response:', response.data);
      
      if (response.data?.success && response.data?.data) {
        setTonerUsages(response.data.data || []);
      } else if (Array.isArray(response.data)) {
        setTonerUsages(response.data || []);
      } else {
        console.log('No toner usages found or API returned unexpected format');
        setTonerUsages([]);
      }
    } catch (error) {
      console.error('Error fetching toner usages:', error);
      console.error('Error response:', error.response?.data);
      toast.error('Toner kullanımları yüklenirken hata oluştu');
      setTonerUsages([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Bu toner kullanımını silmek istediğinizden emin misiniz?')) {
      try {
        await tonerUsageApi.delete(id);
        toast.success('Toner kullanımı başarıyla silindi');
        fetchTonerUsages();
      } catch (error) {
        console.error('Error deleting toner usage:', error);
        toast.error('Toner kullanımı silinirken hata oluştu');
      }
    }
  };

  const getStatusIcon = (status) => {
    switch (status.toLowerCase()) {
      case 'active':
        return <Droplets className="h-5 w-5 text-blue-500" />;
      case 'replaced':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'low':
        return <AlertTriangle className="h-5 w-5 text-yellow-500" />;
      default:
        return <Clock className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'active':
        return 'bg-blue-100 text-blue-800';
      case 'replaced':
        return 'bg-green-100 text-green-800';
      case 'low':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const calculateRemainingPages = (toner) => {
    const usedPages = toner.pagesPrinted || 0;
    const expectedPages = toner.expectedPages || 0;
    return Math.max(0, expectedPages - usedPages);
  };

  const calculateEfficiency = (toner) => {
    const expectedPages = toner.expectedPages || 0;
    const pagesPrinted = toner.pagesPrinted || 0;
    if (expectedPages === 0) return 0;
    return ((pagesPrinted / expectedPages) * 100).toFixed(1);
  };

  const filteredTonerUsages = (tonerUsages || []).filter(usage => {
    if (!usage) return false;
    
    const matchesSearch = (usage.tonerModel?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
                         (usage.tonerBrand?.toLowerCase() || '').includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || (usage.status?.toLowerCase() || '') === statusFilter;
    const matchesBrand = brandFilter === 'all' || (usage.tonerBrand?.toLowerCase() || '') === brandFilter;
    
    return matchesSearch && matchesStatus && matchesBrand;
  });

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Toner Kullanımı</h1>
          <p className="text-gray-600">Yazıcı toner kullanımını takip edin</p>
        </div>
        <Link
          to="/add-toner-usage"
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700"
        >
          <Plus className="h-5 w-5 mr-2" />
          Yeni Toner Kullanımı
        </Link>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-lg shadow">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Arama</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Toner modeli, markası..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-md w-full focus:ring-primary-500 focus:border-primary-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Durum</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
            >
              <option value="all">Tümü</option>
              <option value="active">Aktif</option>
              <option value="low">Düşük</option>
              <option value="replaced">Değiştirildi</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Marka</label>
            <select
              value={brandFilter}
              onChange={(e) => setBrandFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
            >
              <option value="all">Tümü</option>
              {Array.from(new Set((tonerUsages || []).map(u => u?.tonerBrand).filter(Boolean))).map(brand => (
                <option key={brand} value={brand.toLowerCase()}>{brand}</option>
              ))}
            </select>
          </div>
          <div className="flex items-end">
            <button
              onClick={() => {
                setSearchTerm('');
                setStatusFilter('all');
                setBrandFilter('all');
              }}
              className="w-full px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded-md hover:bg-gray-200"
            >
              <Filter className="h-4 w-4 inline mr-2" />
              Filtreleri Temizle
            </button>
          </div>
        </div>
      </div>

      {/* Toner Usage List */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          {filteredTonerUsages.length === 0 ? (
            <div className="text-center py-12">
              <Droplets className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">Toner kullanımı bulunamadı</h3>
              <p className="mt-1 text-sm text-gray-500">
                {searchTerm || statusFilter !== 'all' || brandFilter !== 'all' 
                  ? 'Filtreleri değiştirmeyi deneyin.' 
                  : 'Henüz toner kullanım kaydı bulunmuyor.'}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Durum
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Toner Modeli
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Marka
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Basılan Sayfa
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Kalan Sayfa
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Verimlilik
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Maliyet
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      İşlemler
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredTonerUsages.map((usage) => (
                    <tr key={usage.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          {getStatusIcon(usage.status)}
                          <span className={`ml-2 inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(usage.status)}`}>
                            {usage.status}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {usage.tonerModel || 'Model belirtilmemiş'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {usage.tonerBrand || 'Marka belirtilmemiş'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {(usage.pagesPrinted || 0).toLocaleString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {calculateRemainingPages(usage).toLocaleString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        <div className="flex items-center">
                          <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                            <div 
                              className="bg-primary-600 h-2 rounded-full" 
                              style={{ width: `${Math.min(100, calculateEfficiency(usage))}%` }}
                            ></div>
                          </div>
                          <span>{calculateEfficiency(usage)}%</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        ₺{(usage.tonerCost || 0).toFixed(2)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex space-x-2">
                          <Link
                            to={`/toner-usage/${usage.id}`}
                            className="text-primary-600 hover:text-primary-900"
                          >
                            <Eye className="h-4 w-4" />
                          </Link>
                          <Link
                            to={`/edit-toner-usage/${usage.id}`}
                            className="text-blue-600 hover:text-blue-900"
                          >
                            <Edit className="h-4 w-4" />
                          </Link>
                          <button
                            onClick={() => handleDelete(usage.id)}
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
          )}
        </div>
      </div>
    </div>
  );
};

export default TonerUsage; 