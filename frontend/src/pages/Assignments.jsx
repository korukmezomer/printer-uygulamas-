import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FileText, 
  Plus, 
  Search, 
  Filter, 
  Edit, 
  Trash2, 
  Eye,
  CheckCircle,
  Clock,
  X,
  Printer
} from 'lucide-react';
import toast from 'react-hot-toast';
import { assignmentApi } from '../services/api';

const Assignments = () => {
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const navigate = useNavigate();

  useEffect(() => {
    fetchAssignments();
  }, []);

  const fetchAssignments = async () => {
    try {
      setLoading(true);
      const response = await assignmentApi.getAll();
      if (response.data.success) {
        setAssignments(response.data.data || []);
      } else {
        toast.error('Atamalar yüklenirken hata oluştu');
      }
    } catch (error) {
      console.error('Error fetching assignments:', error);
      toast.error('Atamalar yüklenirken hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  const filteredAssignments = assignments.filter(assignment => {
    const matchesSearch = 
      assignment.printerModel?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      assignment.printerModelBrand?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      assignment.printerModelModel?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      assignment.serialNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      assignment.userName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      assignment.departmentName?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || assignment.status?.toLowerCase() === filterStatus.toLowerCase();
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'inactive':
        return 'bg-red-100 text-red-800';
      case 'transferred':
        return 'bg-blue-100 text-blue-800';
      case 'returned':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
      case 'active':
        return <CheckCircle className="h-4 w-4" />;
      case 'inactive':
        return <X className="h-4 w-4" />;
      case 'transferred':
        return <Clock className="h-4 w-4" />;
      case 'returned':
        return <X className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  const getStatusText = (status) => {
    switch (status?.toLowerCase()) {
      case 'active':
        return 'Aktif';
      case 'inactive':
        return 'Pasif';
      case 'transferred':
        return 'Transfer Edildi';
      case 'returned':
        return 'İade Edildi';
      default:
        return 'Bilinmiyor';
    }
  };

  const getTypeText = (type) => {
    switch (type?.toLowerCase()) {
      case 'user':
        return 'Kullanıcı';
      case 'department':
        return 'Departman';
      case 'location':
        return 'Konum';
      case 'temporary':
        return 'Geçici';
      default:
        return 'Bilinmiyor';
    }
  };

  const getLocationName = (locationId) => {
    const locations = {
      1: 'Başkanlık',
      2: 'Genel Sekreterlik',
      3: 'Mali Hizmetler Müdürlüğü',
      4: 'İnsan Kaynakları ve Eğitim Müdürlüğü',
      5: 'Fen İşleri Müdürlüğü',
      6: 'İmar ve Şehircilik Müdürlüğü',
      7: 'Çevre Koruma ve Kontrol Müdürlüğü',
      8: 'Kültür ve Sosyal İşler Müdürlüğü',
      9: 'Sosyal Yardım İşleri Müdürlüğü',
      10: 'Bilgi İşlem Müdürlüğü',
      11: 'Zabıta Müdürlüğü',
      12: 'İtfaiye Müdürlüğü',
      13: 'Temizlik İşleri Müdürlüğü',
      14: 'Park ve Bahçeler Müdürlüğü',
      15: 'Basın Yayın ve Halkla İlişkiler Müdürlüğü',
      16: 'Meclis Hizmetleri Müdürlüğü',
      17: 'Hukuk İşleri Müdürlüğü',
      18: 'Destek Hizmetleri Müdürlüğü',
      19: 'Strateji Geliştirme Müdürlüğü',
      20: 'Özel Kalem Müdürlüğü'
    };
    return locations[locationId] || 'Bilinmeyen Konum';
  };

  const handleDelete = async (id) => {
    if (window.confirm('Bu atamayı silmek istediğinizden emin misiniz?')) {
      try {
        const response = await assignmentApi.delete(id);
        if (response.data.success) {
          toast.success('Atama başarıyla silindi');
          fetchAssignments(); // Listeyi yenile
        } else {
          toast.error('Atama silinirken hata oluştu');
        }
      } catch (error) {
        console.error('Error deleting assignment:', error);
        toast.error('Atama silinirken hata oluştu');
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
          <h1 className="text-2xl font-bold text-gray-900">Atamalar</h1>
          <p className="mt-1 text-sm text-gray-500">
            Yazıcı atamalarını kullanıcılar ve departmanlar için yönetin
          </p>
        </div>
        <div className="mt-4 sm:mt-0">
          <button 
            onClick={() => navigate('/add-assignment')}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700"
          >
            <Plus className="h-4 w-4 mr-2" />
            Yeni Atama
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white shadow rounded-lg p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-1">
              Ara
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                id="search"
                placeholder="Yazıcı modeli, seri no, kullanıcı ara..."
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
              <option value="all">Tüm Durumlar</option>
              <option value="active">Aktif</option>
              <option value="inactive">Pasif</option>
              <option value="transferred">Transfer Edildi</option>
              <option value="returned">İade Edildi</option>
            </select>
          </div>
          <div className="flex items-end">
            <button className="w-full inline-flex items-center justify-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
              <Filter className="h-4 w-4 mr-2" />
              Daha Fazla Filtre
            </button>
          </div>
        </div>
      </div>

      {/* Assignments Table */}
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">
            Yazıcı Atamaları ({filteredAssignments.length})
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Yazıcı Bilgileri
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Atanan
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Konum
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Durum
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Başlangıç Tarihi
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Atayan
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  İşlemler
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredAssignments.length === 0 ? (
                <tr>
                  <td colSpan="7" className="px-6 py-12 text-center text-gray-500">
                    Henüz atama yapılmamış. İlk atamanızı yapmak için "Yeni Atama" butonuna tıklayın.
                  </td>
                </tr>
              ) : (
                filteredAssignments.map((assignment) => (
                  <tr key={assignment.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10">
                          <div className="h-10 w-10 rounded-full bg-primary-100 flex items-center justify-center">
                            <Printer className="h-5 w-5 text-primary-600" />
                          </div>
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">
                            {assignment.printerModelBrand} {assignment.printerModelModel}
                          </div>
                          <div className="text-sm text-gray-500">
                            Seri No: {assignment.serialNumber}
                          </div>
                          <div className="text-xs text-gray-400">
                            {getTypeText(assignment.type)} • {assignment.totalPagesPrinted?.toLocaleString() || '0'} sayfa
                          </div>
                          <div className="mt-1">
                            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                              <CheckCircle className="h-3 w-3 mr-1" />
                              Atanmış
                            </span>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {assignment.userName || assignment.departmentName || 'Atanmamış'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {assignment.locationId ? getLocationName(assignment.locationId) : 
                       assignment.locationName ? assignment.locationName :
                       assignment.departmentName ? assignment.departmentName :
                       'Konum Belirtilmemiş'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(assignment.status)}`}>
                        {getStatusIcon(assignment.status)}
                        <span className="ml-1">{getStatusText(assignment.status)}</span>
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {assignment.startDate ? new Date(assignment.startDate).toLocaleDateString('tr-TR') : 'Belirtilmemiş'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {assignment.assignedBy || 'Belirtilmemiş'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex items-center justify-end space-x-2">
                        <button 
                          className="text-primary-600 hover:text-primary-900"
                          onClick={() => navigate(`/assignment/${assignment.id}`)}
                          title="Detayları Görüntüle"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button 
                          className="text-gray-600 hover:text-gray-900"
                          onClick={() => navigate(`/edit-assignment/${assignment.id}`)}
                          title="Düzenle"
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                        <button 
                          className="text-red-600 hover:text-red-900"
                          onClick={() => handleDelete(assignment.id)}
                          title="Sil"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Assignments; 