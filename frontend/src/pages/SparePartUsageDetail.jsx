import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Edit, 
  Trash2, 
  Package, 
  Printer, 
  Calendar, 
  DollarSign, 
  User, 
  Building, 
  FileText,
  Clock,
  Percent,
  AlertTriangle
} from 'lucide-react';
import { sparePartUsageApi } from '../services/api';
import toast from 'react-hot-toast';

const SparePartUsageDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [sparePartUsage, setSparePartUsage] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSparePartUsage();
  }, [id]);

  const fetchSparePartUsage = async () => {
    try {
      setLoading(true);
      const response = await sparePartUsageApi.getById(id);
      
      if (response.data?.success && response.data?.data) {
        setSparePartUsage(response.data.data);
      } else if (response.data) {
        setSparePartUsage(response.data);
      } else {
        toast.error('Yedek parça kullanım kaydı bulunamadı');
        navigate('/spare-part-usage');
      }
    } catch (error) {
      console.error('Error fetching spare part usage:', error);
      toast.error('Yedek parça kullanım kaydı yüklenirken hata oluştu');
      navigate('/spare-part-usage');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Bu yedek parça kullanım kaydını silmek istediğinizden emin misiniz?')) {
      return;
    }

    try {
      const response = await sparePartUsageApi.delete(id);
      if (response.data?.success) {
        toast.success('Yedek parça kullanım kaydı başarıyla silindi');
        navigate('/spare-part-usage');
      } else {
        toast.error('Yedek parça kullanım kaydı silinirken hata oluştu');
      }
    } catch (error) {
      console.error('Error deleting spare part usage:', error);
      toast.error('Yedek parça kullanım kaydı silinirken hata oluştu');
    }
  };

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

  if (!sparePartUsage) {
    return (
      <div className="text-center py-12">
        <Package className="mx-auto h-12 w-12 text-gray-400" />
        <h3 className="mt-2 text-sm font-medium text-gray-900">Yedek parça kullanım kaydı bulunamadı</h3>
        <p className="mt-1 text-sm text-gray-500">Aradığınız kayıt mevcut değil.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigate('/spare-part-usage')}
            className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Geri
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Yedek Parça Kullanım Detayı</h1>
            <p className="text-gray-600">Yedek parça kullanım kaydı bilgileri</p>
          </div>
        </div>
        <div className="flex space-x-3">
          <button
            onClick={() => navigate(`/edit-spare-part-usage/${id}`)}
            className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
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

      {/* Content */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-medium text-gray-900">
              {sparePartUsage.sparePartName}
            </h2>
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(sparePartUsage.status)}`}>
              {getStatusText(sparePartUsage.status)}
            </span>
          </div>
        </div>

        <div className="px-6 py-4 space-y-6">
          {/* Yedek Parça Bilgileri */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Package className="h-5 w-5 text-primary-600" />
              <h3 className="text-lg font-medium text-gray-900">Yedek Parça Bilgileri</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <span className="text-sm font-medium text-gray-500">Parça Adı</span>
                <p className="text-sm text-gray-900">{sparePartUsage.sparePartName}</p>
              </div>
              <div>
                <span className="text-sm font-medium text-gray-500">Kurulum Süresi</span>
                <p className="text-sm text-gray-900">{sparePartUsage.daysInstalled} gün</p>
              </div>
            </div>
          </div>

          {/* Yazıcı Bilgileri */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Printer className="h-5 w-5 text-primary-600" />
              <h3 className="text-lg font-medium text-gray-900">Yazıcı Bilgileri</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <span className="text-sm font-medium text-gray-500">Yazıcı Modeli</span>
                <p className="text-sm text-gray-900">{sparePartUsage.printerModel}</p>
              </div>
              <div>
                <span className="text-sm font-medium text-gray-500">Konum</span>
                <p className="text-sm text-gray-900">{sparePartUsage.printerLocation}</p>
              </div>
            </div>
          </div>

          {/* Zaman Bilgileri */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Calendar className="h-5 w-5 text-primary-600" />
              <h3 className="text-lg font-medium text-gray-900">Zaman Bilgileri</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <span className="text-sm font-medium text-gray-500">Kurulum Tarihi</span>
                <p className="text-sm text-gray-900">
                  {new Date(sparePartUsage.installDate).toLocaleDateString('tr-TR')}
                </p>
              </div>
              {sparePartUsage.removalDate && (
                <div>
                  <span className="text-sm font-medium text-gray-500">Kaldırma Tarihi</span>
                  <p className="text-sm text-gray-900">
                    {new Date(sparePartUsage.removalDate).toLocaleDateString('tr-TR')}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Maliyet Bilgileri */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <DollarSign className="h-5 w-5 text-primary-600" />
              <h3 className="text-lg font-medium text-gray-900">Maliyet Bilgileri</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <span className="text-sm font-medium text-gray-500">Toplam Maliyet</span>
                <p className="text-sm text-gray-900">₺{sparePartUsage.cost?.toFixed(2)}</p>
              </div>
              {sparePartUsage.costPerPage > 0 && (
                <div>
                  <span className="text-sm font-medium text-gray-500">Sayfa Başına Maliyet</span>
                  <p className="text-sm text-gray-900">₺{sparePartUsage.costPerPage?.toFixed(4)}</p>
                </div>
              )}
              {sparePartUsage.efficiencyPercentage > 0 && (
                <div>
                  <span className="text-sm font-medium text-gray-500">Verimlilik</span>
                  <p className="text-sm text-gray-900">%{sparePartUsage.efficiencyPercentage?.toFixed(1)}</p>
                </div>
              )}
            </div>
          </div>

          {/* Kullanım İstatistikleri */}
          {sparePartUsage.pagesPrinted && (
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <FileText className="h-5 w-5 text-primary-600" />
                <h3 className="text-lg font-medium text-gray-900">Kullanım İstatistikleri</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <span className="text-sm font-medium text-gray-500">Basılan Sayfa</span>
                  <p className="text-sm text-gray-900">{sparePartUsage.pagesPrinted?.toLocaleString()}</p>
                </div>
                <div>
                  <span className="text-sm font-medium text-gray-500">Günlük Ortalama</span>
                  <p className="text-sm text-gray-900">
                    {sparePartUsage.daysInstalled > 0 
                      ? Math.round(sparePartUsage.pagesPrinted / sparePartUsage.daysInstalled)
                      : 0} sayfa/gün
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Teknisyen ve Şirket Bilgileri */}
          {(sparePartUsage.technician || sparePartUsage.company) && (
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <User className="h-5 w-5 text-primary-600" />
                <h3 className="text-lg font-medium text-gray-900">Teknisyen ve Şirket</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {sparePartUsage.technician && (
                  <div>
                    <span className="text-sm font-medium text-gray-500">Teknisyen</span>
                    <p className="text-sm text-gray-900">{sparePartUsage.technician}</p>
                  </div>
                )}
                {sparePartUsage.company && (
                  <div>
                    <span className="text-sm font-medium text-gray-500">Şirket</span>
                    <p className="text-sm text-gray-900">{sparePartUsage.company}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Neden ve Notlar */}
          {(sparePartUsage.reason || sparePartUsage.notes) && (
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <AlertTriangle className="h-5 w-5 text-primary-600" />
                <h3 className="text-lg font-medium text-gray-900">Neden ve Notlar</h3>
              </div>
              <div className="space-y-4">
                {sparePartUsage.reason && (
                  <div>
                    <span className="text-sm font-medium text-gray-500">Değişim Nedeni</span>
                    <p className="text-sm text-gray-900">{sparePartUsage.reason}</p>
                  </div>
                )}
                {sparePartUsage.notes && (
                  <div>
                    <span className="text-sm font-medium text-gray-500">Notlar</span>
                    <p className="text-sm text-gray-900">{sparePartUsage.notes}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Sistem Bilgileri */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Clock className="h-5 w-5 text-primary-600" />
              <h3 className="text-lg font-medium text-gray-900">Sistem Bilgileri</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <span className="text-sm font-medium text-gray-500">Oluşturulma Tarihi</span>
                <p className="text-sm text-gray-900">
                  {new Date(sparePartUsage.createdAt).toLocaleDateString('tr-TR')} {new Date(sparePartUsage.createdAt).toLocaleTimeString('tr-TR')}
                </p>
              </div>
              <div>
                <span className="text-sm font-medium text-gray-500">Son Güncelleme</span>
                <p className="text-sm text-gray-900">
                  {new Date(sparePartUsage.updatedAt).toLocaleDateString('tr-TR')} {new Date(sparePartUsage.updatedAt).toLocaleTimeString('tr-TR')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SparePartUsageDetail; 