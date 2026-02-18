import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Plus, 
  Search, 
  Filter, 
  Eye, 
  Edit, 
  Trash2, 
  AlertTriangle,
  CheckCircle,
  Clock,
  XCircle
} from 'lucide-react';
import { failureApi } from '../services/api';
import toast from 'react-hot-toast';

const Failures = () => {
  const [failures, setFailures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [severityFilter, setSeverityFilter] = useState('all');

  useEffect(() => {
    fetchFailures();
  }, []);

  const fetchFailures = async () => {
    try {
      setLoading(true);
      const response = await failureApi.getAll();
      console.log('Failures API response:', response.data);
      if (response.data?.success && response.data?.data) {
        setFailures(response.data.data);
      } else {
        setFailures(response.data || []);
      }
    } catch (error) {
      console.error('Error fetching failures:', error);
      toast.error('Arızalar yüklenirken hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Bu arızayı silmek istediğinizden emin misiniz?')) {
      try {
        await failureApi.delete(id);
        toast.success('Arıza başarıyla silindi');
        fetchFailures();
      } catch (error) {
        console.error('Error deleting failure:', error);
        toast.error('Arıza silinirken hata oluştu');
      }
    }
  };

  const getStatusIcon = (status) => {
    switch (status.toLowerCase()) {
      case 'active':
      case 'aktif':
        return <AlertTriangle className="h-5 w-5 text-red-500" />;
      case 'resolved':
      case 'çözüldü':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'pending':
      case 'beklemede':
        return <Clock className="h-5 w-5 text-yellow-500" />;
      case 'closed':
      case 'kapalı':
        return <XCircle className="h-5 w-5 text-gray-500" />;
      default:
        return <XCircle className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'active':
      case 'aktif':
        return 'bg-red-100 text-red-800';
      case 'resolved':
      case 'çözüldü':
        return 'bg-green-100 text-green-800';
      case 'pending':
      case 'beklemede':
        return 'bg-yellow-100 text-yellow-800';
      case 'closed':
      case 'kapalı':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity.toLowerCase()) {
      case 'critical':
      case 'kritik':
        return 'bg-red-100 text-red-800';
      case 'high':
      case 'yüksek':
        return 'bg-orange-100 text-orange-800';
      case 'medium':
      case 'orta':
        return 'bg-yellow-100 text-yellow-800';
      case 'low':
      case 'düşük':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getFailureTypeText = (type) => {
    switch (type?.toLowerCase()) {
      case 'paperjam':
        return 'Kağıt Sıkışması';
      case 'tonerissue':
        return 'Toner Sorunu';
      case 'networkissue':
        return 'Ağ Sorunu';
      case 'hardwarefailure':
        return 'Donanım Arızası';
      case 'softwareissue':
        return 'Yazılım Sorunu';
      case 'powerissue':
        return 'Güç Sorunu';
      case 'printquality':
        return 'Yazdırma Kalitesi';
      case 'mechanicalfailure':
        return 'Mekanik Arıza';
      case 'electricalfailure':
        return 'Elektrik Arızası';
      case 'other':
        return 'Diğer';
      default:
        return type || 'Tip belirtilmemiş';
    }
  };

  const filteredFailures = failures.filter(failure => {
    const failureTypeText = getFailureTypeText(failure.type).toLowerCase();
    const matchesSearch = failure.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         failure.type?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         failureTypeText.includes(searchTerm.toLowerCase()) ||
                         failure.errorCode?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         failure.technician?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || failure.status?.toLowerCase() === statusFilter;
    const matchesSeverity = severityFilter === 'all' || failure.severity?.toLowerCase() === severityFilter;
    
    return matchesSearch && matchesStatus && matchesSeverity;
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
          <h1 className="text-2xl font-bold text-gray-900">Arızalar</h1>
          <p className="text-gray-600">Yazıcı arızalarını yönetin</p>
        </div>
        <Link
          to="/add-failure"
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700"
        >
          <Plus className="h-5 w-5 mr-2" />
          Yeni Arıza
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
                placeholder="Arıza açıklaması, tipi (kağıt sıkışması, toner...), teknisyen..."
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
            <option value="pending">Beklemede</option>
            <option value="resolved">Çözüldü</option>
            <option value="closed">Kapalı</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Önem Derecesi</label>
            <select
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
            >
                          <option value="all">Tümü</option>
            <option value="critical">Kritik</option>
            <option value="high">Yüksek</option>
            <option value="medium">Orta</option>
            <option value="low">Düşük</option>
            <option value="normal">Normal</option>
            </select>
          </div>
          <div className="flex items-end">
            <button
              onClick={() => {
                setSearchTerm('');
                setStatusFilter('all');
                setSeverityFilter('all');
              }}
              className="w-full px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded-md hover:bg-gray-200"
            >
              <Filter className="h-4 w-4 inline mr-2" />
              Filtreleri Temizle
            </button>
          </div>
        </div>
      </div>

      {/* Failures List */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          {filteredFailures.length === 0 ? (
            <div className="text-center py-12">
              <AlertTriangle className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">Arıza bulunamadı</h3>
              <p className="mt-1 text-sm text-gray-500">
                {searchTerm || statusFilter !== 'all' || severityFilter !== 'all' 
                  ? 'Filtreleri değiştirmeyi deneyin.' 
                  : 'Henüz arıza kaydı bulunmuyor.'}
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
                      Arıza Tipi
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Açıklama
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Önem Derecesi
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Arıza Tarihi
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Teknisyen
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      İşlemler
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredFailures.map((failure) => (
                    <tr key={failure.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          {getStatusIcon(failure.status)}
                          <span className={`ml-2 inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(failure.status)}`}>
                            {failure.status === 'active' ? 'Aktif' : 
                             failure.status === 'resolved' ? 'Çözüldü' : 
                             failure.status === 'pending' ? 'Beklemede' : 
                             failure.status === 'closed' ? 'Kapalı' : 
                             failure.status}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {getFailureTypeText(failure.type)}
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-900 max-w-xs truncate" title={failure.description}>
                          {failure.description || 'Açıklama yok'}
                        </div>
                        {failure.errorCode && (
                          <div className="text-sm text-gray-500">
                            Hata Kodu: {failure.errorCode}
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getSeverityColor(failure.severity)}`}>
                          {failure.severity === 'critical' ? 'Kritik' : 
                           failure.severity === 'high' ? 'Yüksek' : 
                           failure.severity === 'medium' ? 'Orta' : 
                           failure.severity === 'low' ? 'Düşük' : 
                           failure.severity === 'normal' ? 'Normal' : 
                           failure.severity}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {failure.failureDate ? new Date(failure.failureDate).toLocaleDateString('tr-TR') : 'Tarih belirtilmemiş'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {failure.technician || 'Atanmamış'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex space-x-2">
                          <Link
                            to={`/failure/${failure.id}`}
                            className="text-primary-600 hover:text-primary-900"
                          >
                            <Eye className="h-4 w-4" />
                          </Link>
                          <Link
                            to={`/edit-failure/${failure.id}`}
                            className="text-blue-600 hover:text-blue-900"
                          >
                            <Edit className="h-4 w-4" />
                          </Link>
                          <button
                            onClick={() => handleDelete(failure.id)}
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

export default Failures; 