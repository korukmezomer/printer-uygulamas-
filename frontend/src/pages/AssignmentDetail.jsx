import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Edit, 
  Trash2, 
  Printer, 
  User, 
  Building, 
  MapPin, 
  Calendar,
  FileText,
  CheckCircle,
  Clock,
  X
} from 'lucide-react';
import toast from 'react-hot-toast';
import { assignmentApi } from '../services/api';

const AssignmentDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [assignment, setAssignment] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAssignment();
  }, [id]);

  const fetchAssignment = async () => {
    try {
      setLoading(true);
      const response = await assignmentApi.getById(id);
      if (response.data.success) {
        setAssignment(response.data.data);
      } else {
        toast.error('Atama detayları yüklenirken hata oluştu');
        navigate('/assignments');
      }
    } catch (error) {
      console.error('Error fetching assignment:', error);
      toast.error('Atama detayları yüklenirken hata oluştu');
      navigate('/assignments');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Bu atamayı silmek istediğinizden emin misiniz?')) {
      try {
        const response = await assignmentApi.delete(id);
        if (response.data.success) {
          toast.success('Atama başarıyla silindi');
          navigate('/assignments');
        } else {
          toast.error('Atama silinirken hata oluştu');
        }
      } catch (error) {
        console.error('Error deleting assignment:', error);
        toast.error('Atama silinirken hata oluştu');
      }
    }
  };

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

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!assignment) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Atama bulunamadı</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigate('/assignments')}
            className="flex items-center text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Geri Dön
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Atama Detayları</h1>
            <p className="mt-1 text-sm text-gray-500">
              Atama bilgilerini görüntüleyin ve yönetin
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={() => navigate(`/edit-assignment/${id}`)}
            className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
          >
            <Edit className="h-4 w-4 mr-2" />
            Düzenle
          </button>
          <button
            onClick={handleDelete}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700"
          >
            <Trash2 className="h-4 w-4 mr-2" />
            Sil
          </button>
        </div>
      </div>

      {/* Assignment Information */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Atama Bilgileri</h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Printer Information */}
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-3">
                <Printer className="h-5 w-5 text-primary-600" />
                <h4 className="text-sm font-medium text-gray-900">Yazıcı Bilgileri</h4>
              </div>
              <div className="space-y-2 text-sm">
                <div>
                  <span className="font-medium text-gray-700">Marka/Model:</span>
                  <p className="text-gray-900">{assignment.printerModelBrand} {assignment.printerModelModel}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Seri No:</span>
                  <p className="text-gray-900">{assignment.serialNumber}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Toplam Sayfa:</span>
                  <p className="text-gray-900">{assignment.totalPagesPrinted?.toLocaleString() || '0'}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Satın Alma Tarihi:</span>
                  <p className="text-gray-900">{new Date(assignment.purchaseDate).toLocaleDateString('tr-TR')}</p>
                </div>
                {assignment.printerModelIsColor !== null && (
                  <div>
                    <span className="font-medium text-gray-700">Renkli:</span>
                    <p className="text-gray-900">{assignment.printerModelIsColor ? 'Evet' : 'Hayır'}</p>
                  </div>
                )}
                {assignment.printerModelIsNetwork !== null && (
                  <div>
                    <span className="font-medium text-gray-700">Ağ Yazıcısı:</span>
                    <p className="text-gray-900">{assignment.printerModelIsNetwork ? 'Evet' : 'Hayır'}</p>
                  </div>
                )}
                {assignment.printerModelIsWireless !== null && (
                  <div>
                    <span className="font-medium text-gray-700">Kablosuz:</span>
                    <p className="text-gray-900">{assignment.printerModelIsWireless ? 'Evet' : 'Hayır'}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Assignment Details */}
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-3">
                <FileText className="h-5 w-5 text-primary-600" />
                <h4 className="text-sm font-medium text-gray-900">Atama Detayları</h4>
              </div>
              <div className="space-y-2 text-sm">
                <div>
                  <span className="font-medium text-gray-700">Atama Tipi:</span>
                  <p className="text-gray-900">{getTypeText(assignment.type)}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Durum:</span>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(assignment.status)}`}>
                    {getStatusIcon(assignment.status)}
                    <span className="ml-1">{getStatusText(assignment.status)}</span>
                  </span>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Başlangıç Tarihi:</span>
                  <p className="text-gray-900">{new Date(assignment.startDate).toLocaleDateString('tr-TR')}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Atayan Kişi:</span>
                  <p className="text-gray-900">{assignment.assignedBy || 'Belirtilmemiş'}</p>
                </div>
                {assignment.reason && (
                  <div>
                    <span className="font-medium text-gray-700">Atama Nedeni:</span>
                    <p className="text-gray-900">{assignment.reason}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Assigned To */}
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-3">
                {assignment.type === 'User' ? (
                  <User className="h-5 w-5 text-primary-600" />
                ) : assignment.type === 'Department' ? (
                  <Building className="h-5 w-5 text-primary-600" />
                ) : (
                  <MapPin className="h-5 w-5 text-primary-600" />
                )}
                <h4 className="text-sm font-medium text-gray-900">
                  {assignment.type === 'User' ? 'Atanan Kullanıcı' : 
                   assignment.type === 'Department' ? 'Atanan Departman' : 'Atanan Konum'}
                </h4>
              </div>
              <div className="space-y-2 text-sm">
                {assignment.type === 'User' && assignment.userName && (
                  <div>
                    <span className="font-medium text-gray-700">Kullanıcı:</span>
                    <p className="text-gray-900">{assignment.userName}</p>
                  </div>
                )}
                {assignment.type === 'Department' && assignment.departmentName && (
                  <div>
                    <span className="font-medium text-gray-700">Departman:</span>
                    <p className="text-gray-900">{assignment.departmentName}</p>
                  </div>
                )}
                {assignment.type === 'Location' && assignment.locationId && (
                  <div>
                    <span className="font-medium text-gray-700">Daire Başkanlığı:</span>
                    <p className="text-gray-900">{getLocationName(assignment.locationId)}</p>
                  </div>
                )}
                {assignment.locationName && (
                  <div>
                    <span className="font-medium text-gray-700">Konum:</span>
                    <p className="text-gray-900">{assignment.locationName}</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Notes */}
          {assignment.notes && (
            <div className="mt-6">
              <h4 className="text-sm font-medium text-gray-900 mb-2">Notlar</h4>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-700">{assignment.notes}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AssignmentDetail; 