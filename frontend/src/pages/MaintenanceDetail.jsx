import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Edit, 
  Trash2, 
  Printer, 
  Wrench, 
  Calendar,
  FileText,
  CheckCircle,
  Clock,
  AlertTriangle,
  DollarSign,
  User
} from 'lucide-react';
import toast from 'react-hot-toast';
import { maintenanceApi } from '../services/api';

const MaintenanceDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [maintenance, setMaintenance] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMaintenance();
  }, [id]);

  const fetchMaintenance = async () => {
    try {
      setLoading(true);
      const response = await maintenanceApi.getById(id);
      if (response.data.success) {
        setMaintenance(response.data.data);
      } else {
        toast.error('Bakım kaydı bulunamadı');
        navigate('/maintenance');
      }
    } catch (error) {
      console.error('Error fetching maintenance:', error);
      toast.error('Bakım kaydı yüklenirken hata oluştu');
      navigate('/maintenance');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Bu bakım kaydını silmek istediğinizden emin misiniz?')) {
      return;
    }

    try {
      const response = await maintenanceApi.delete(id);
      if (response.data.success) {
        toast.success('Bakım kaydı başarıyla silindi');
        navigate('/maintenance');
      } else {
        toast.error(response.data.message || 'Bakım kaydı silinirken hata oluştu');
      }
    } catch (error) {
      console.error('Error deleting maintenance:', error);
      toast.error('Bakım kaydı silinirken hata oluştu');
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'scheduled':
        return 'bg-yellow-100 text-yellow-800';
      case 'inprogress':
        return 'bg-blue-100 text-blue-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
      case 'scheduled':
        return <Clock className="h-4 w-4" />;
      case 'inprogress':
        return <Wrench className="h-4 w-4" />;
      case 'completed':
        return <CheckCircle className="h-4 w-4" />;
      case 'cancelled':
        return <AlertTriangle className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  const getStatusText = (status) => {
    switch (status?.toLowerCase()) {
      case 'scheduled':
        return 'Planlandı';
      case 'inprogress':
        return 'Devam Ediyor';
      case 'completed':
        return 'Tamamlandı';
      case 'cancelled':
        return 'İptal Edildi';
      default:
        return 'Bilinmiyor';
    }
  };

  const getTypeText = (type) => {
    switch (type?.toLowerCase()) {
      case 'preventive':
        return 'Önleyici Bakım';
      case 'corrective':
        return 'Düzeltici Bakım';
      case 'emergency':
        return 'Acil Bakım';
      case 'routine':
        return 'Rutin Bakım';
      default:
        return 'Bilinmiyor';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!maintenance) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Bakım kaydı bulunamadı</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigate('/maintenance')}
            className="flex items-center text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Geri Dön
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Bakım Detayları</h1>
            <p className="mt-1 text-sm text-gray-500">
              Bakım kaydı bilgilerini görüntüleyin ve yönetin
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={() => navigate(`/edit-maintenance/${id}`)}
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

      {/* Maintenance Information */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Bakım Bilgileri</h3>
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
                  <p className="text-gray-900">{maintenance.printerModelBrand} {maintenance.printerModelModel}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Seri No:</span>
                  <p className="text-gray-900">{maintenance.serialNumber}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Toplam Sayfa:</span>
                  <p className="text-gray-900">{maintenance.totalPagesPrinted?.toLocaleString() || '0'}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Son Bakım Tarihi:</span>
                  <p className="text-gray-900">{new Date(maintenance.lastMaintenanceDate).toLocaleDateString('tr-TR')}</p>
                </div>
                {maintenance.printerModelIsColor !== null && (
                  <div>
                    <span className="font-medium text-gray-700">Renkli:</span>
                    <p className="text-gray-900">{maintenance.printerModelIsColor ? 'Evet' : 'Hayır'}</p>
                  </div>
                )}
                {maintenance.printerModelIsNetwork !== null && (
                  <div>
                    <span className="font-medium text-gray-700">Ağ Yazıcısı:</span>
                    <p className="text-gray-900">{maintenance.printerModelIsNetwork ? 'Evet' : 'Hayır'}</p>
                  </div>
                )}
                {maintenance.printerModelIsWireless !== null && (
                  <div>
                    <span className="font-medium text-gray-700">Kablosuz:</span>
                    <p className="text-gray-900">{maintenance.printerModelIsWireless ? 'Evet' : 'Hayır'}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Maintenance Details */}
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-3">
                <Wrench className="h-5 w-5 text-primary-600" />
                <h4 className="text-sm font-medium text-gray-900">Bakım Detayları</h4>
              </div>
              <div className="space-y-2 text-sm">
                <div>
                  <span className="font-medium text-gray-700">Bakım Türü:</span>
                  <p className="text-gray-900">{getTypeText(maintenance.type)}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Durum:</span>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(maintenance.status)}`}>
                    {getStatusIcon(maintenance.status)}
                    <span className="ml-1">{getStatusText(maintenance.status)}</span>
                  </span>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Bakım Tarihi:</span>
                  <p className="text-gray-900">{new Date(maintenance.maintenanceDate).toLocaleDateString('tr-TR')}</p>
                </div>
                {maintenance.nextMaintenanceDate && (
                  <div>
                    <span className="font-medium text-gray-700">Sonraki Bakım:</span>
                    <p className="text-gray-900">{new Date(maintenance.nextMaintenanceDate).toLocaleDateString('tr-TR')}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Technician and Cost */}
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-3">
                <User className="h-5 w-5 text-primary-600" />
                <h4 className="text-sm font-medium text-gray-900">Teknisyen ve Maliyet</h4>
              </div>
              <div className="space-y-2 text-sm">
                <div>
                  <span className="font-medium text-gray-700">Teknisyen:</span>
                  <p className="text-gray-900">{maintenance.technician || 'Belirtilmemiş'}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Maliyet:</span>
                  <p className="text-gray-900">{maintenance.cost ? `${maintenance.cost.toLocaleString('tr-TR')} TL` : 'Belirtilmemiş'}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Oluşturulma Tarihi:</span>
                  <p className="text-gray-900">{new Date(maintenance.createdAt).toLocaleDateString('tr-TR')}</p>
                </div>
                {maintenance.updatedAt && (
                  <div>
                    <span className="font-medium text-gray-700">Güncellenme Tarihi:</span>
                    <p className="text-gray-900">{new Date(maintenance.updatedAt).toLocaleDateString('tr-TR')}</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="mt-6">
            <h4 className="text-sm font-medium text-gray-900 mb-2">Açıklama</h4>
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-sm text-gray-700">{maintenance.description || 'Açıklama bulunmuyor'}</p>
            </div>
          </div>

          {/* Notes */}
          {maintenance.notes && (
            <div className="mt-6">
              <h4 className="text-sm font-medium text-gray-900 mb-2">Notlar</h4>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-700">{maintenance.notes}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MaintenanceDetail; 