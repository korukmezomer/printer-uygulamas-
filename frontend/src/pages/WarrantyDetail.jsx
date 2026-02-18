import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { warrantyApi } from '../services/api';

const WarrantyDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [warranty, setWarranty] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWarrantyDetail();
  }, [id]);

  const fetchWarrantyDetail = async () => {
    try {
      setLoading(true);
      const response = await warrantyApi.getById(id);
      const warranty = response.data?.success ? response.data.data : response.data;
      setWarranty(warranty);
    } catch (error) {
      console.error('Error fetching warranty detail:', error);
      toast.error('Garanti detayları yüklenirken hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Bu garanti kaydını silmek istediğinizden emin misiniz?')) {
      return;
    }

    try {
      await warrantyApi.delete(id);
      toast.success('Garanti kaydı başarıyla silindi');
      navigate('/warranties');
    } catch (error) {
      console.error('Error deleting warranty:', error);
      toast.error('Garanti kaydı silinirken hata oluştu');
    }
  };

  const getWarrantyStatus = () => {
    if (!warranty.endDate) return 'Aktif';
    if (warranty.daysRemaining > 0) return 'Aktif';
    if (warranty.daysRemaining === 0) return 'Bugün Sona Eriyor';
    return 'Süresi Dolmuş';
  };

  const getStatusColor = (status) => {
    if (status === 'Aktif') return 'bg-green-100 text-green-800';
    if (status === 'Bugün Sona Eriyor') return 'bg-yellow-100 text-yellow-800';
    return 'bg-red-100 text-red-800';
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!warranty) {
    return (
      <div className="text-center py-8">
        <h2 className="text-xl font-semibold text-gray-600">Garanti kaydı bulunamadı</h2>
      </div>
    );
  }

  const status = getWarrantyStatus();

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white rounded-lg shadow-md">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900">Garanti Detayları</h1>
            <div className="flex space-x-3">
                              <button
                  onClick={() => navigate(`/edit-warranty/${id}`)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                >
                  Düzenle
                </button>
                <button
                  onClick={handleDelete}
                  className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
                >
                  Sil
                </button>
                <button
                  onClick={() => navigate('/warranties')}
                  className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors"
                >
                  Geri
                </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Basic Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">Temel Bilgiler</h3>
              
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700">ID</label>
                  <p className="mt-1 text-sm text-gray-900">{warranty.id}</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Yazıcı</label>
                  <p className="mt-1 text-sm text-gray-900">
                    {warranty.printerModel || 'Belirtilmemiş'}
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Garanti Tipi</label>
                  <p className="mt-1 text-sm text-gray-900">
                    {warranty.type === 'Manufacturer' ? 'Üretici Garantisi' :
                     warranty.type === 'Extended' ? 'Uzatılmış Garanti' :
                     warranty.type === 'Service' ? 'Servis Garantisi' :
                     warranty.type === 'Parts' ? 'Parça Garantisi' :
                     warranty.type === 'Labor' ? 'İşçilik Garantisi' :
                     warranty.type}
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Durum</label>
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(status)}`}>
                    {status}
                  </span>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Garanti Sağlayıcısı</label>
                  <p className="mt-1 text-sm text-gray-900">
                    {warranty.warrantyProvider || 'Belirtilmemiş'}
                  </p>
                </div>
              </div>
            </div>

            {/* Date Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">Tarih Bilgileri</h3>
              
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Başlangıç Tarihi</label>
                  <p className="mt-1 text-sm text-gray-900">
                    {new Date(warranty.startDate).toLocaleDateString('tr-TR')}
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Bitiş Tarihi</label>
                  <p className="mt-1 text-sm text-gray-900">
                    {warranty.endDate 
                      ? new Date(warranty.endDate).toLocaleDateString('tr-TR')
                      : 'Bitiş tarihi belirtilmemiş'
                    }
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Süre</label>
                  <p className="mt-1 text-sm text-gray-900">
                    {warranty.endDate 
                      ? `${Math.ceil((new Date(warranty.endDate) - new Date(warranty.startDate)) / (1000 * 60 * 60 * 24))} gün`
                      : 'Devam ediyor'
                    }
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Garanti Detayları */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Garanti Detayları</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700">Sözleşme Numarası</label>
                <p className="mt-1 text-sm text-gray-900">
                  {warranty.contractNumber || 'Belirtilmemiş'}
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Sözleşme Değeri</label>
                <p className="mt-1 text-sm text-gray-900">
                  {warranty.contractValue ? `${warranty.contractValue.toLocaleString('tr-TR')} TL` : 'Belirtilmemiş'}
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">İletişim Kişisi</label>
                <p className="mt-1 text-sm text-gray-900">
                  {warranty.contactPerson || 'Belirtilmemiş'}
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">İletişim Telefonu</label>
                <p className="mt-1 text-sm text-gray-900">
                  {warranty.contactPhone || 'Belirtilmemiş'}
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">İletişim E-posta</label>
                <p className="mt-1 text-sm text-gray-900">
                  {warranty.contactEmail || 'Belirtilmemiş'}
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Kalan Gün</label>
                <p className="mt-1 text-sm text-gray-900">
                  {warranty.daysRemaining > 0 ? `${warranty.daysRemaining} gün` : warranty.daysRemaining === 0 ? 'Bugün sona eriyor' : 'Süresi dolmuş'}
                </p>
              </div>
            </div>
          </div>

          {/* Kapsam Detayları */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Kapsam Detayları</h3>
            <p className="text-sm text-gray-900">
              {warranty.coverageDetails || 'Kapsam detayları belirtilmemiş'}
            </p>
          </div>

          {/* Notlar */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Notlar</h3>
            <p className="text-sm text-gray-900">
              {warranty.notes || 'Not bulunmuyor'}
            </p>
          </div>

          {/* Zaman Damgaları */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Zaman Damgaları</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Oluşturulma Tarihi</label>
                <p className="mt-1 text-sm text-gray-900">
                  {new Date(warranty.createdAt).toLocaleString('tr-TR')}
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Güncellenme Tarihi</label>
                <p className="mt-1 text-sm text-gray-900">
                  {warranty.updatedAt 
                    ? new Date(warranty.updatedAt).toLocaleString('tr-TR')
                    : 'Güncellenmemiş'
                  }
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WarrantyDetail; 