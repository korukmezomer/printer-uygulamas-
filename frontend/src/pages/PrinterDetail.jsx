import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Printer, 
  ArrowLeft, 
  Edit, 
  Calendar,
  MapPin,
  DollarSign,
  FileText,
  Activity,
  Settings,
  Building
} from 'lucide-react';
import toast from 'react-hot-toast';
import { printerApi } from '../services/api';

const PrinterDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [printer, setPrinter] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPrinter();
  }, [id]);

  const fetchPrinter = async () => {
    try {
      setLoading(true);
      const response = await printerApi.getById(id);
      if (response.data.success) {
        setPrinter(response.data.data);
      } else {
        toast.error('Yazıcı bilgileri yüklenirken hata oluştu');
        navigate('/printers');
      }
    } catch (error) {
      console.error('Error fetching printer:', error);
      toast.error('Yazıcı bilgileri yüklenirken hata oluştu');
      navigate('/printers');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'inactive':
        return 'bg-red-100 text-red-800';
      case 'undermaintenance':
        return 'bg-yellow-100 text-yellow-800';
      case 'retired':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status) => {
    switch (status?.toLowerCase()) {
      case 'active':
        return 'Aktif';
      case 'inactive':
        return 'Pasif';
      case 'undermaintenance':
        return 'Bakımda';
      case 'retired':
        return 'Emekli';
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

  if (!printer) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Yazıcı bulunamadı</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigate('/printers')}
            className="flex items-center text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Geri Dön
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Yazıcı Detayları</h1>
            <p className="mt-1 text-sm text-gray-500">
              Yazıcı bilgilerini görüntüleyin ve yönetin
            </p>
          </div>
        </div>
        <button
          onClick={() => navigate(`/edit-printer/${id}`)}
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700"
        >
          <Edit className="h-4 w-4 mr-2" />
          Düzenle
        </button>
      </div>

      {/* Printer Info */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center">
            <div className="flex-shrink-0 h-12 w-12">
              <div className="h-12 w-12 rounded-full bg-primary-100 flex items-center justify-center">
                <Printer className="h-6 w-6 text-primary-600" />
              </div>
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-medium text-gray-900">
                {printer.printerModelModel || 'Model Belirtilmemiş'}
              </h3>
              <p className="text-sm text-gray-500">
                {printer.printerModelBrand} - {printer.serialNumber}
              </p>
            </div>
            <div className="ml-auto">
              <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(printer.status)}`}>
                {getStatusText(printer.status)}
              </span>
            </div>
          </div>
        </div>

        <div className="px-6 py-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Basic Information */}
            <div className="space-y-4">
              <h4 className="text-lg font-medium text-gray-900">Temel Bilgiler</h4>
              
              <div className="space-y-3">
                <div className="flex items-center">
                  <Settings className="h-5 w-5 text-gray-400 mr-3" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Yazıcı Modeli</p>
                    <p className="text-sm text-gray-500">
                      {printer.printerModelBrand} {printer.printerModelModel}
                    </p>
                  </div>
                </div>

                <div className="flex items-center">
                  <FileText className="h-5 w-5 text-gray-400 mr-3" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Seri Numarası</p>
                    <p className="text-sm text-gray-500">{printer.serialNumber}</p>
                  </div>
                </div>

                <div className="flex items-center">
                  <Building className="h-5 w-5 text-gray-400 mr-3" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Departman</p>
                    <p className="text-sm text-gray-500">{printer.departmentOrRoom || 'Belirtilmemiş'}</p>
                  </div>
                </div>

                <div className="flex items-center">
                  <Activity className="h-5 w-5 text-gray-400 mr-3" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Durum</p>
                    <p className="text-sm text-gray-500">{getStatusText(printer.status)}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Financial Information */}
            <div className="space-y-4">
              <h4 className="text-lg font-medium text-gray-900">Finansal ve Performans Bilgileri</h4>
              
              <div className="space-y-3">
                <div className="flex items-center">
                  <DollarSign className="h-5 w-5 text-gray-400 mr-3" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Satın Alma Fiyatı</p>
                    <p className="text-sm text-gray-500">{printer.purchasePrice?.toLocaleString('tr-TR')} TL</p>
                  </div>
                </div>

                <div className="flex items-center">
                  <Calendar className="h-5 w-5 text-gray-400 mr-3" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Satın Alma Tarihi</p>
                    <p className="text-sm text-gray-500">
                      {printer.purchaseDate ? new Date(printer.purchaseDate).toLocaleDateString('tr-TR') : 'Belirtilmemiş'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center">
                  <FileText className="h-5 w-5 text-gray-400 mr-3" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Adet</p>
                    <p className="text-sm text-gray-500">{printer.quantity} adet</p>
                  </div>
                </div>

                <div className="flex items-center">
                  <Activity className="h-5 w-5 text-gray-400 mr-3" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Toplam Basılan Sayfa</p>
                    <p className="text-sm text-gray-500">{printer.totalPagesPrinted?.toLocaleString() || '0'} sayfa</p>
                  </div>
                </div>

                <div className="flex items-center">
                  <Calendar className="h-5 w-5 text-gray-400 mr-3" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Son Bakım Tarihi</p>
                    <p className="text-sm text-gray-500">
                      {printer.lastMaintenanceDate ? new Date(printer.lastMaintenanceDate).toLocaleDateString('tr-TR') : 'Belirtilmemiş'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center">
                  <DollarSign className="h-5 w-5 text-gray-400 mr-3" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Sayfa Başına Maliyet</p>
                    <p className="text-sm text-gray-500">
                      {printer.costPerPage ? `${printer.costPerPage.toFixed(4)} TL` : 'Hesaplanamadı'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Printer Model Details */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <h4 className="text-lg font-medium text-gray-900 mb-4">Yazıcı Model Detayları</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div className="flex items-center">
                  <Settings className="h-5 w-5 text-gray-400 mr-3" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Ortalama Ömür (Sayfa)</p>
                    <p className="text-sm text-gray-500">
                      {printer.printerModelAverageLifetimePages?.toLocaleString() || 'Belirtilmemiş'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center">
                  <DollarSign className="h-5 w-5 text-gray-400 mr-3" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Ortalama Toner Maliyeti</p>
                    <p className="text-sm text-gray-500">
                      {printer.printerModelAverageTonerCost ? `${printer.printerModelAverageTonerCost} TL` : 'Belirtilmemiş'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center">
                  <DollarSign className="h-5 w-5 text-gray-400 mr-3" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Ortalama Yedek Parça Maliyeti</p>
                    <p className="text-sm text-gray-500">
                      {printer.printerModelAverageSparePartCost ? `${printer.printerModelAverageSparePartCost} TL` : 'Belirtilmemiş'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center">
                  <Activity className="h-5 w-5 text-gray-400 mr-3" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Ortalama Arıza Oranı</p>
                    <p className="text-sm text-gray-500">
                      {printer.printerModelAverageFailureRate ? `${(printer.printerModelAverageFailureRate * 100).toFixed(2)}%` : 'Belirtilmemiş'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center">
                  <DollarSign className="h-5 w-5 text-gray-400 mr-3" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Ortalama Bakım Maliyeti</p>
                    <p className="text-sm text-gray-500">
                      {printer.printerModelAverageMaintenanceCost ? `${printer.printerModelAverageMaintenanceCost} TL` : 'Belirtilmemiş'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center">
                  <Activity className="h-5 w-5 text-gray-400 mr-3" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Aylık Ortalama Sayfa</p>
                    <p className="text-sm text-gray-500">
                      {printer.printerModelAveragePagesPerMonth?.toLocaleString() || 'Belirtilmemiş'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Notes */}
          {printer.notes && (
            <div className="mt-6 pt-6 border-t border-gray-200">
              <h4 className="text-lg font-medium text-gray-900 mb-3">Notlar</h4>
              <p className="text-sm text-gray-600 bg-gray-50 p-4 rounded-md">
                {printer.notes}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PrinterDetail; 