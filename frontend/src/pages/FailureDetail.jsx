import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { failureApi } from '../services/api';

const FailureDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [failure, setFailure] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFailure();
  }, [id]);

  const fetchFailure = async () => {
    try {
      const response = await failureApi.getById(id);
      console.log('Failure detail response:', response.data);
      if (response.data?.success && response.data?.data) {
        setFailure(response.data.data);
      } else {
        setFailure(response.data || null);
      }
    } catch (error) {
      console.error('Error fetching failure:', error);
      toast.error('Arıza kaydı yüklenirken hata oluştu');
      navigate('/failures');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Bu arıza kaydını silmek istediğinizden emin misiniz?')) {
      return;
    }

    try {
      const response = await failureApi.delete(id);
      console.log('Delete response:', response.data);
      if (response.data?.success) {
        toast.success('Arıza kaydı başarıyla silindi');
        navigate('/failures');
      } else {
        toast.error(response.data?.message || 'Arıza kaydı silinirken hata oluştu');
      }
    } catch (error) {
      console.error('Error deleting failure:', error);
      toast.error('Arıza kaydı silinirken hata oluştu');
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded mb-4"></div>
            <div className="space-y-3">
              <div className="h-4 bg-gray-200 rounded"></div>
              <div className="h-4 bg-gray-200 rounded"></div>
              <div className="h-4 bg-gray-200 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!failure) {
    return null;
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'Open': return 'bg-red-100 text-red-800';
      case 'InProgress': return 'bg-yellow-100 text-yellow-800';
      case 'Resolved': return 'bg-green-100 text-green-800';
      case 'Closed': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'Low': return 'bg-green-100 text-green-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'High': return 'bg-orange-100 text-orange-800';
      case 'Critical': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeColor = (type) => {
    switch (type?.toLowerCase()) {
      case 'hardwarefailure': return 'bg-red-100 text-red-800';
      case 'softwareissue': return 'bg-blue-100 text-blue-800';
      case 'networkissue': return 'bg-purple-100 text-purple-800';
      case 'paperjam': return 'bg-yellow-100 text-yellow-800';
      case 'tonerissue': return 'bg-gray-100 text-gray-800';
      case 'powerissue': return 'bg-orange-100 text-orange-800';
      case 'printquality': return 'bg-indigo-100 text-indigo-800';
      case 'mechanicalfailure': return 'bg-red-100 text-red-800';
      case 'electricalfailure': return 'bg-red-100 text-red-800';
      case 'other': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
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

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Arıza Detayları</h1>
          <div className="flex space-x-2">
            <button
              onClick={() => navigate('/failures')}
              className="px-4 py-2 text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
            >
              Geri Dön
            </button>
            <button
              onClick={() => navigate(`/edit-failure/${id}`)}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Düzenle
            </button>
            <button
              onClick={handleDelete}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              Sil
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Yazıcı</label>
              <p className="mt-1 text-sm text-gray-900">
                {failure.printerModel || 'Bilinmeyen'}
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Arıza Tipi</label>
              <span className={`inline-block mt-1 px-2 py-1 text-xs font-medium rounded-full ${getTypeColor(failure.type)}`}>
                {getFailureTypeText(failure.type)}
              </span>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Önem Derecesi</label>
              <span className={`inline-block mt-1 px-2 py-1 text-xs font-medium rounded-full ${getSeverityColor(failure.severity)}`}>
                {failure.severity}
              </span>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Durum</label>
              <span className={`inline-block mt-1 px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(failure.status)}`}>
                {failure.status}
              </span>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Teknisyen</label>
              <p className="mt-1 text-sm text-gray-900">
                {failure.technician || 'Belirtilmemiş'}
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Şirket</label>
              <p className="mt-1 text-sm text-gray-900">
                {failure.company || 'Belirtilmemiş'}
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Arıza Tarihi</label>
              <p className="mt-1 text-sm text-gray-900">
                {new Date(failure.failureDate).toLocaleString('tr-TR')}
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Çözüm Tarihi</label>
              <p className="mt-1 text-sm text-gray-900">
                {failure.resolvedDate ? new Date(failure.resolvedDate).toLocaleString('tr-TR') : 'Henüz çözülmedi'}
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Çözüm Süresi</label>
              <p className="mt-1 text-sm text-gray-900">
                {failure.resolutionTimeHours} saat
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Duraklama Süresi</label>
              <p className="mt-1 text-sm text-gray-900">
                {failure.downtimeHours} saat
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Onarım Maliyeti</label>
              <p className="mt-1 text-sm text-gray-900">
                {failure.repairCost ? `${failure.repairCost.toLocaleString('tr-TR')} TL` : 'Belirtilmemiş'}
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Duraklama Maliyeti</label>
              <p className="mt-1 text-sm text-gray-900">
                {failure.downtimeCost ? `${failure.downtimeCost.toLocaleString('tr-TR')} TL` : 'Hesaplanmamış'}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Açıklama</label>
            <p className="mt-1 text-sm text-gray-900 bg-gray-50 p-3 rounded-lg">
              {failure.description || 'Açıklama bulunmuyor'}
            </p>
          </div>

          {failure.solution && (
            <div>
              <label className="block text-sm font-medium text-gray-700">Çözüm</label>
              <p className="mt-1 text-sm text-gray-900 bg-gray-50 p-3 rounded-lg">
                {failure.solution}
              </p>
            </div>
          )}

          {failure.errorCode && (
            <div>
              <label className="block text-sm font-medium text-gray-700">Hata Kodu</label>
              <p className="mt-1 text-sm text-gray-900 bg-gray-50 p-3 rounded-lg font-mono">
                {failure.errorCode}
              </p>
            </div>
          )}

          {failure.notes && (
            <div>
              <label className="block text-sm font-medium text-gray-700">Notlar</label>
              <p className="mt-1 text-sm text-gray-900 bg-gray-50 p-3 rounded-lg">
                {failure.notes}
              </p>
            </div>
          )}

          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <input
                type="checkbox"
                checked={failure.isRecurring}
                disabled
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label className="ml-2 text-sm text-gray-700">Tekrarlayan Arıza</label>
            </div>
            <div className="flex items-center">
              <input
                type="checkbox"
                checked={failure.isResolved}
                disabled
                className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
              />
              <label className="ml-2 text-sm text-gray-700">Çözüldü</label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FailureDetail; 