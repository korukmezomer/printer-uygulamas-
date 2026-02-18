import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Package, 
  Plus, 
  Search, 
  Filter, 
  Edit, 
  Trash2, 
  Eye,
  AlertTriangle,
  CheckCircle,
  Clock,
  Printer,
  Building
} from 'lucide-react';
import { sparePartApi } from '../services/api';
import toast from 'react-hot-toast';

const SpareParts = () => {
  const [spareParts, setSpareParts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  useEffect(() => {
    fetchSpareParts();
  }, []);

  const fetchSpareParts = async () => {
    try {
      setLoading(true);
      const response = await sparePartApi.getAll();
      console.log('SpareParts API response:', response.data);
      if (response.data?.success && response.data?.data) {
        setSpareParts(response.data.data);
      } else {
        setSpareParts(response.data || []);
      }
    } catch (error) {
      console.error('Error fetching spare parts:', error);
      toast.error('Yedek parçalar yüklenirken hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  const filteredSpareParts = spareParts.filter(part => {
    const matchesSearch = part.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         part.partNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         part.type?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         part.brand?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         part.model?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         part.forPrinterModelName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         part.supplierName?.toLowerCase().includes(searchTerm.toLowerCase());
    
    let matchesFilter = true;
    if (filterStatus === 'low-stock') {
      matchesFilter = part.currentStock <= part.minStockLevel && part.currentStock > 0;
    } else if (filterStatus === 'out-of-stock') {
      matchesFilter = part.currentStock === 0;
    } else if (filterStatus === 'in-stock') {
      matchesFilter = part.currentStock > part.minStockLevel;
    }
    
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (part) => {
    if (part.currentStock === 0) {
      return 'bg-red-100 text-red-800';
    } else if (part.currentStock <= part.minStockLevel) {
      return 'bg-yellow-100 text-yellow-800';
    } else {
      return 'bg-green-100 text-green-800';
    }
  };

  const getStatusIcon = (part) => {
    if (part.currentStock === 0) {
      return <Clock className="h-4 w-4" />;
    } else if (part.currentStock <= part.minStockLevel) {
      return <AlertTriangle className="h-4 w-4" />;
    } else {
      return <CheckCircle className="h-4 w-4" />;
    }
  };

  const getStatusText = (part) => {
    if (part.currentStock === 0) {
      return 'Stokta Yok';
    } else if (part.currentStock <= part.minStockLevel) {
      return 'Düşük Stok';
    } else {
      return 'Stokta';
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Bu yedek parçayı silmek istediğinizden emin misiniz?')) {
      try {
        await sparePartApi.delete(id);
        toast.success('Yedek parça başarıyla silindi');
        fetchSpareParts();
      } catch (error) {
        console.error('Error deleting spare part:', error);
        toast.error('Yedek parça silinirken hata oluştu');
      }
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Yedek Parçalar</h1>
          <p className="mt-1 text-sm text-gray-500">
            Yazıcı yedek parça envanterini yönetin
          </p>
        </div>
        <div className="mt-4 sm:mt-0">
          <Link
            to="/add-spare-part"
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700"
          >
            <Plus className="h-4 w-4 mr-2" />
            Yeni Yedek Parça
          </Link>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white shadow rounded-lg p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-1">
              Arama
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                id="search"
                placeholder="Parça adı, numarası, türü, marka, model, yazıcı modeli, tedarikçi ara..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
          </div>
          <div>
            <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">
              Durum
            </label>
            <select
              id="status"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="all">Tümü</option>
              <option value="in-stock">Stokta</option>
              <option value="low-stock">Düşük Stok</option>
              <option value="out-of-stock">Stokta Yok</option>
            </select>
          </div>
          <div className="flex items-end">
            <button 
              onClick={() => {
                setSearchTerm('');
                setFilterStatus('all');
              }}
              className="w-full inline-flex items-center justify-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
            >
              <Filter className="h-4 w-4 mr-2" />
              Filtreleri Temizle
            </button>
          </div>
        </div>
      </div>

      {/* Spare Parts Table */}
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">
            Yedek Parça Envanteri ({filteredSpareParts.length})
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Durum
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Yedek Parça Bilgileri
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Uyumlu Yazıcı
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Stok
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Maliyet
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  İşlemler
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredSpareParts.map((part) => (
                <tr key={part.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      {getStatusIcon(part)}
                      <span className={`ml-2 inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(part)}`}>
                        {getStatusText(part)}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <Package className="h-5 w-5 text-primary-600 mr-3" />
                      <div>
                        <div className="text-sm font-medium text-gray-900">{part.name}</div>
                        <div className="text-sm text-gray-500">
                          {part.brand} {part.model} • {part.partNumber}
                        </div>
                        <div className="text-sm text-gray-500">
                          {part.type} • {part.expectedLifetime} ay ömür
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <Printer className="h-4 w-4 text-gray-400 mr-2" />
                      <div className="text-sm text-gray-900">{part.forPrinterModelName}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {part.currentStock} / {part.minStockLevel} (min)
                    </div>
                    {part.isLowStock && (
                      <div className="text-xs text-yellow-600">
                        {part.daysUntilStockout} gün kaldı
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      ₺{part.unitCost?.toFixed(2)}
                    </div>
                    <div className="text-xs text-gray-500">
                      Toplam: ₺{(part.unitCost * part.currentStock)?.toFixed(2)}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <Link
                        to={`/spare-part/${part.id}`}
                        className="text-primary-600 hover:text-primary-900"
                      >
                        <Eye className="h-4 w-4" />
                      </Link>
                      <Link
                        to={`/edit-spare-part/${part.id}`}
                        className="text-blue-600 hover:text-blue-900"
                      >
                        <Edit className="h-4 w-4" />
                      </Link>
                      <button
                        onClick={() => handleDelete(part.id)}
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
      </div>
    </div>
  );
};

export default SpareParts; 