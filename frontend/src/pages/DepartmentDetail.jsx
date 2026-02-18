import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { ArrowLeft, Edit, Trash2 } from 'lucide-react';
import api from '../services/api';

const DepartmentDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [department, setDepartment] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDepartment();
  }, [id]);

  const fetchDepartment = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/department/${id}`);
      setDepartment(response.data);
    } catch (error) {
      console.error('Error fetching department:', error);
      toast.error('Bölüm bilgileri yüklenirken hata oluştu');
      navigate('/departments');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Bu bölümü silmek istediğinizden emin misiniz?')) {
      return;
    }

    try {
      await api.delete(`/department/${id}`);
      toast.success('Bölüm başarıyla silindi');
      navigate('/departments');
    } catch (error) {
      console.error('Error deleting department:', error);
      toast.error('Bölüm silinirken hata oluştu');
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!department) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <p className="text-gray-500 text-center">Bölüm bulunamadı.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white rounded-lg shadow-md">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <button
                onClick={() => navigate('/departments')}
                className="p-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <h1 className="text-2xl font-bold text-gray-900">{department.name}</h1>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={() => navigate(`/edit-department/${id}`)}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors flex items-center space-x-2"
              >
                <Edit className="h-4 w-4" />
                <span>Düzenle</span>
              </button>
              <button
                onClick={handleDelete}
                className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors flex items-center space-x-2"
              >
                <Trash2 className="h-4 w-4" />
                <span>Sil</span>
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Basic Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Temel Bilgiler</h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Bölüm Adı</label>
                  <p className="text-sm text-gray-900">{department.name}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Müdür</label>
                  <p className="text-sm text-gray-900">{department.manager || 'Müdür belirtilmemiş'}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Durum</label>
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                    department.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {department.isActive ? 'Aktif' : 'Pasif'}
                  </span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">İletişim Bilgileri</h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Telefon</label>
                  <p className="text-sm text-gray-900">{department.contactNumber || 'Telefon belirtilmemiş'}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">E-posta</label>
                  <p className="text-sm text-gray-900">{department.email || 'E-posta belirtilmemiş'}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">İletişim Kişisi</label>
                  <p className="text-sm text-gray-900">{department.contactPerson || 'İletişim kişisi belirtilmemiş'}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Description */}
          {department.description && (
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Açıklama</h3>
              <p className="text-sm text-gray-900">{department.description}</p>
            </div>
          )}



          {/* Additional Contact Information */}
          {(department.contactPhone || department.contactEmail) && (
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Ek İletişim Bilgileri</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {department.contactPhone && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700">İletişim Telefonu</label>
                    <p className="text-sm text-gray-900">{department.contactPhone}</p>
                  </div>
                )}
                {department.contactEmail && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700">İletişim E-postası</label>
                    <p className="text-sm text-gray-900">{department.contactEmail}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Notes */}
          {department.notes && (
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Notlar</h3>
              <p className="text-sm text-gray-900">{department.notes}</p>
            </div>
          )}

          {/* Created/Updated Info */}
          <div className="border-t pt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-gray-500">
              <div>
                <label className="block font-medium text-gray-700">Oluşturulma Tarihi</label>
                <p>{new Date(department.createdAt).toLocaleDateString('tr-TR')}</p>
              </div>
              <div>
                <label className="block font-medium text-gray-700">Son Güncelleme</label>
                <p>{new Date(department.updatedAt).toLocaleDateString('tr-TR')}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DepartmentDetail; 