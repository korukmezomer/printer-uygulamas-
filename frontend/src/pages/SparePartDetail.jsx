import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { sparePartApi } from '../services/api';

const SparePartDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [sparePart, setSparePart] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSparePartDetail();
  }, [id]);

  const fetchSparePartDetail = async () => {
    try {
      setLoading(true);
      const response = await sparePartApi.getById(id);
      const sparePart = response.data?.success ? response.data.data : response.data;
      setSparePart(sparePart);
    } catch (error) {
      console.error('Error fetching spare part detail:', error);
      toast.error('Yedek parça detayları yüklenirken hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Bu yedek parçayı silmek istediğinizden emin misiniz?')) {
      return;
    }

    try {
      await sparePartApi.delete(id);
      toast.success('Yedek parça başarıyla silindi');
      navigate('/spare-parts');
    } catch (error) {
      console.error('Error deleting spare part:', error);
      toast.error('Yedek parça silinirken hata oluştu');
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!sparePart) {
    return (
      <div className="text-center py-8">
        <h2 className="text-xl font-semibold text-gray-600">Yedek parça bulunamadı</h2>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white rounded-lg shadow-md">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900">Yedek Parça Detayları</h1>
            <div className="flex space-x-3">
                              <button
                  onClick={() => navigate(`/edit-spare-part/${id}`)}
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
                  onClick={() => navigate('/spare-parts')}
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
                  <p className="mt-1 text-sm text-gray-900">{sparePart.id}</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Ad</label>
                  <p className="mt-1 text-sm text-gray-900">{sparePart.name}</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Parça Numarası</label>
                  <p className="mt-1 text-sm text-gray-900">{sparePart.partNumber}</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Kategori</label>
                  <p className="mt-1 text-sm text-gray-900">{sparePart.category || 'Belirtilmemiş'}</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Üretici</label>
                  <p className="mt-1 text-sm text-gray-900">{sparePart.manufacturer || 'Belirtilmemiş'}</p>
                </div>
              </div>
            </div>

            {/* Stok ve Fiyatlandırma */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">Stok ve Fiyatlandırma</h3>
              
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Birim Fiyat</label>
                  <p className="mt-1 text-sm text-gray-900">{sparePart.unitPrice?.toLocaleString('tr-TR')} TL</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Stok Miktarı</label>
                  <p className="mt-1 text-sm text-gray-900">{sparePart.stockQuantity}</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Minimum Stok Seviyesi</label>
                  <p className="mt-1 text-sm text-gray-900">{sparePart.minimumStockLevel}</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Konum</label>
                  <p className="mt-1 text-sm text-gray-900">{sparePart.location || 'Belirtilmemiş'}</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Tedarikçi</label>
                  <p className="mt-1 text-sm text-gray-900">
                    {sparePart.supplier?.name || 'Atanmamış'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Açıklama */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Açıklama</h3>
            <p className="text-sm text-gray-900">
              {sparePart.description || 'Açıklama bulunmuyor'}
            </p>
          </div>

          {/* Notlar */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Notlar</h3>
            <p className="text-sm text-gray-900">
              {sparePart.notes || 'Not bulunmuyor'}
            </p>
          </div>

          {/* Zaman Damgaları */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Zaman Damgaları</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Oluşturulma Tarihi</label>
                <p className="mt-1 text-sm text-gray-900">
                  {new Date(sparePart.createdAt).toLocaleString('tr-TR')}
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Güncellenme Tarihi</label>
                <p className="mt-1 text-sm text-gray-900">
                  {sparePart.updatedAt 
                    ? new Date(sparePart.updatedAt).toLocaleString('tr-TR')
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

export default SparePartDetail; 