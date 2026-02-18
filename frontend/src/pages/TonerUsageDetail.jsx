import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Edit, 
  Trash2, 
  Droplets, 
  Printer,
  Calendar,
  FileText,
  DollarSign,
  Percent
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import { tonerUsageApi } from '../services/api';

const TonerUsageDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [tonerUsage, setTonerUsage] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTonerUsageDetail();
  }, [id]);

  const fetchTonerUsageDetail = async () => {
    try {
      setLoading(true);
      const response = await tonerUsageApi.getById(id);
      if (response.data.success) {
        setTonerUsage(response.data.data);
      } else {
        toast.error('Toner kullanım kaydı bulunamadı');
        navigate('/toner-usage');
      }
    } catch (error) {
      console.error('Error fetching toner usage detail:', error);
      toast.error('Toner kullanım detayları yüklenirken hata oluştu');
      navigate('/toner-usage');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Bu toner kullanım kaydını silmek istediğinizden emin misiniz?')) {
      return;
    }

    try {
      const response = await tonerUsageApi.delete(id);
      if (response.data.success) {
        toast.success('Toner kullanım kaydı başarıyla silindi');
        navigate('/toner-usage');
      } else {
        toast.error('Toner kullanım kaydı silinirken hata oluştu');
      }
    } catch (error) {
      console.error('Error deleting toner usage:', error);
      toast.error('Toner kullanım kaydı silinirken hata oluştu');
    }
  };

  // Calculate cost per page
  const calculateCostPerPage = () => {
    if (!tonerUsage || tonerUsage.pagesPrinted <= 0) return 0;
    return tonerUsage.tonerCost / tonerUsage.pagesPrinted;
  };

  // Calculate efficiency percentage
  const calculateEfficiency = () => {
    if (!tonerUsage || tonerUsage.expectedPages <= 0) return 0;
    return (tonerUsage.pagesPrinted / tonerUsage.expectedPages) * 100;
  };

  // Calculate remaining pages
  const calculateRemainingPages = () => {
    if (!tonerUsage) return 0;
    return Math.max(0, tonerUsage.expectedPages - tonerUsage.pagesPrinted);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!tonerUsage) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Toner kullanım kaydı bulunamadı</p>
      </div>
    );
  }

  const costPerPage = calculateCostPerPage();
  const efficiency = calculateEfficiency();
  const remainingPages = calculateRemainingPages();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigate('/toner-usage')}
            className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Geri
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Toner Kullanım Detayları</h1>
            <p className="text-gray-600">Toner kullanım kaydı bilgilerini görüntüleyin</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={() => navigate(`/edit-toner-usage/${id}`)}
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

      {/* Toner Usage Information */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Toner Kullanım Bilgileri</h3>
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
                  <p className="text-gray-900">{tonerUsage.printerModelBrand} {tonerUsage.printerModelModel}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Seri No:</span>
                  <p className="text-gray-900">{tonerUsage.serialNumber}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Durum:</span>
                  <p className="text-gray-900">{tonerUsage.printerStatus}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Mevcut Konum:</span>
                  <p className="text-gray-900">{tonerUsage.departmentOrRoom}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Toplam Sayfa:</span>
                  <p className="text-gray-900">{tonerUsage.totalPagesPrinted?.toLocaleString() || '0'}</p>
                </div>
                {tonerUsage.printerModelIsColor !== null && (
                  <div>
                    <span className="font-medium text-gray-700">Renkli:</span>
                    <p className="text-gray-900">{tonerUsage.printerModelIsColor ? 'Evet' : 'Hayır'}</p>
                  </div>
                )}
                {tonerUsage.printerModelIsNetwork !== null && (
                  <div>
                    <span className="font-medium text-gray-700">Ağ Yazıcısı:</span>
                    <p className="text-gray-900">{tonerUsage.printerModelIsNetwork ? 'Evet' : 'Hayır'}</p>
                  </div>
                )}
                {tonerUsage.printerModelIsWireless !== null && (
                  <div>
                    <span className="font-medium text-gray-700">Kablosuz:</span>
                    <p className="text-gray-900">{tonerUsage.printerModelIsWireless ? 'Evet' : 'Hayır'}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Toner Details */}
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-3">
                <Droplets className="h-5 w-5 text-primary-600" />
                <h4 className="text-sm font-medium text-gray-900">Toner Detayları</h4>
              </div>
              <div className="space-y-2 text-sm">
                <div>
                  <span className="font-medium text-gray-700">Toner Markası:</span>
                  <p className="text-gray-900">{tonerUsage.tonerBrand || 'Belirtilmemiş'}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Toner Modeli:</span>
                  <p className="text-gray-900">{tonerUsage.tonerModel || 'Belirtilmemiş'}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Kurulum Tarihi:</span>
                  <p className="text-gray-900">{new Date(tonerUsage.installationDate).toLocaleDateString('tr-TR')}</p>
                </div>
                {tonerUsage.replacementDate && (
                  <div>
                    <span className="font-medium text-gray-700">Değiştirme Tarihi:</span>
                    <p className="text-gray-900">{new Date(tonerUsage.replacementDate).toLocaleDateString('tr-TR')}</p>
                  </div>
                )}
                <div>
                  <span className="font-medium text-gray-700">Durum:</span>
                  <p className="text-gray-900">{tonerUsage.status}</p>
                </div>
              </div>
            </div>

            {/* Usage Statistics */}
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-3">
                <FileText className="h-5 w-5 text-primary-600" />
                <h4 className="text-sm font-medium text-gray-900">Kullanım İstatistikleri</h4>
              </div>
              <div className="space-y-2 text-sm">
                <div>
                  <span className="font-medium text-gray-700">Basılan Sayfa:</span>
                  <p className="text-gray-900">{(tonerUsage.pagesPrinted || 0).toLocaleString()}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Beklenen Sayfa:</span>
                  <p className="text-gray-900">{(tonerUsage.expectedPages || 0).toLocaleString()}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Kalan Sayfa:</span>
                  <p className="text-gray-900">{remainingPages.toLocaleString()}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Verimlilik:</span>
                  <p className="text-gray-900">{efficiency.toFixed(1)}%</p>
                </div>
              </div>
            </div>
          </div>

          {/* Cost Information */}
          <div className="mt-6">
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-3">
                <DollarSign className="h-5 w-5 text-primary-600" />
                <h4 className="text-sm font-medium text-gray-900">Maliyet Bilgileri</h4>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div>
                  <span className="font-medium text-gray-700">Toner Maliyeti:</span>
                  <p className="text-gray-900">₺{(tonerUsage.tonerCost || 0).toFixed(2)}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Sayfa Başına Maliyet:</span>
                  <p className="text-gray-900">₺{costPerPage.toFixed(4)}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Toplam Maliyet:</span>
                  <p className="text-gray-900">₺{(tonerUsage.tonerCost || 0).toFixed(2)}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Timestamps */}
          <div className="mt-6">
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-3">
                <Calendar className="h-5 w-5 text-primary-600" />
                <h4 className="text-sm font-medium text-gray-900">Zaman Bilgileri</h4>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium text-gray-700">Oluşturulma Tarihi:</span>
                  <p className="text-gray-900">{new Date(tonerUsage.createdAt).toLocaleDateString('tr-TR')}</p>
                </div>
                {tonerUsage.updatedAt && (
                  <div>
                    <span className="font-medium text-gray-700">Güncellenme Tarihi:</span>
                    <p className="text-gray-900">{new Date(tonerUsage.updatedAt).toLocaleDateString('tr-TR')}</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Notes */}
          {tonerUsage.notes && (
            <div className="mt-6">
              <h4 className="text-sm font-medium text-gray-900 mb-2">Notlar</h4>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-700">{tonerUsage.notes}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TonerUsageDetail; 