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
  Wrench,
  Printer,
  Calendar,
  DollarSign
} from 'lucide-react';
import { sparePartUsageApi } from '../services/api';
import toast from 'react-hot-toast';

const SparePartUsage = () => {
  const [sparePartUsages, setSparePartUsages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  useEffect(() => {
    fetchSparePartUsages();
  }, []);

  const fetchSparePartUsages = async () => {
    try {
      setLoading(true);
      const response = await sparePartUsageApi.getAll();
      console.log('SparePartUsage API response:', response.data);
      
      if (response.data?.success && response.data?.data) {
        setSparePartUsages(response.data.data);
      } else if (Array.isArray(response.data)) {
        setSparePartUsages(response.data);
      } else {
        console.log('No spare part usages found or API returned unexpected format');
        setSparePartUsages([]);
      }
    } catch (error) {
      console.error('Error fetching spare part usages:', error);
      toast.error('Yedek parça kullanımları yüklenirken hata oluştu');
      setSparePartUsages([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Bu yedek parça kullanım kaydını silmek istediğinizden emin misiniz?')) {
      return;
    }

    try {
      const response = await sparePartUsageApi.delete(id);
      if (response.data?.success) {
        toast.success('Yedek parça kullanım kaydı başarıyla silindi');
        fetchSparePartUsages();
      } else {
        toast.error('Yedek parça kullanım kaydı silinirken hata oluştu');
      }
    } catch (error) {
      console.error('Error deleting spare part usage:', error);
      toast.error('Yedek parça kullanım kaydı silinirken hata oluştu');
    }
  };

  const filteredUsages = sparePartUsages.filter(usage => {
    const matchesSearch = 
      usage.sparePartName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      usage.printerModel?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      usage.printerLocation?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      usage.technician?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      usage.reason?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      usage.notes?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = filterStatus === 'all' || usage.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'installed':
        return 'bg-green-100 text-green-800';
      case 'removed':
        return 'bg-blue-100 text-blue-800';
      case 'failed':
        return 'bg-red-100 text-red-800';
      case 'underwarranty':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status) => {
    switch (status?.toLowerCase()) {
      case 'installed':
        return 'Kurulu';
      case 'removed':
        return 'Kaldırıldı';
      case 'failed':
        return 'Arızalı';
      case 'underwarranty':
        return 'Garanti Altında';
      default:
        return status || 'Bilinmiyor';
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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Yedek Parça Kullanımları</h1>
          <p className="text-gray-600">Yedek parça kullanım kayıtlarını yönetin</p>
        </div>
        <Link
          to="/add-spare-part-usage"
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
        >
          <Plus className="h-4 w-4 mr-2" />
          Yeni Kullanım Kaydı
        </Link>
      </div>

      {/* Filters */}
      <div className="bg-white shadow rounded-lg p-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Yedek parça, yazıcı, teknisyen, neden ara..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-gray-400" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">Tümü</option>
              <option value="installed">Kurulu</option>
              <option value="removed">Kaldırıldı</option>
              <option value="failed">Arızalı</option>
              <option value="underwarranty">Garanti Altında</option>
            </select>
          </div>
        </div>
      </div>

      {/* Spare Part Usages List */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          {filteredUsages.length === 0 ? (
            <div className="text-center py-12">
              <Package className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">Yedek parça kullanımı bulunamadı</h3>
              <p className="mt-1 text-sm text-gray-500">
                {searchTerm || filterStatus !== 'all' 
                  ? 'Filtreleri değiştirmeyi deneyin.' 
                  : 'Henüz yedek parça kullanım kaydı bulunmuyor.'}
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
                      Yedek Parça Bilgileri
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Yazıcı Bilgileri
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Kurulum Tarihi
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
                  {filteredUsages.map((usage) => (
                    <tr key={usage.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(usage.status)}`}>
                          {getStatusText(usage.status)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <Package className="h-5 w-5 text-primary-600 mr-3" />
                          <div>
                            <div className="text-sm font-medium text-gray-900">{usage.sparePartName}</div>
                            <div className="text-sm text-gray-500">
                              {usage.daysInstalled} gün kurulu
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <Printer className="h-4 w-4 text-gray-400 mr-2" />
                          <div>
                            <div className="text-sm text-gray-900">{usage.printerModel}</div>
                            <div className="text-sm text-gray-500">{usage.printerLocation}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <Calendar className="h-4 w-4 text-gray-400 mr-2" />
                          <div className="text-sm text-gray-900">
                            {new Date(usage.installDate).toLocaleDateString('tr-TR')}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <DollarSign className="h-4 w-4 text-gray-400 mr-2" />
                          <div className="text-sm text-gray-900">
                            ₺{usage.cost?.toFixed(2)}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex space-x-2">
                          <Link
                            to={`/spare-part-usage/${usage.id}`}
                            className="text-primary-600 hover:text-primary-900"
                          >
                            <Eye className="h-4 w-4" />
                          </Link>
                          <Link
                            to={`/edit-spare-part-usage/${usage.id}`}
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

export default SparePartUsage; 