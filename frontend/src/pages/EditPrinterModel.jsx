import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import api from '../services/api';

const EditPrinterModel = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    brand: '',
    model: '',
    description: '',
    averageLifetimePages: '',
    averageTonerCost: '',
    averageSparePartCost: '',
    averageFailureRate: '',
    averageMaintenanceCost: '',
    averagePagesPerMonth: '',
    isColor: false,
    isNetwork: false,
    isWireless: false,
    technicalSpecs: '',
    isActive: true
  });

  useEffect(() => {
    fetchPrinterModel();
  }, [id]);

  const fetchPrinterModel = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/printermodel/${id}`);
      if (response.data?.success && response.data?.data) {
        const model = response.data.data;
        setFormData({
          brand: model.brand || '',
          model: model.model || '',
          description: model.description || '',
          averageLifetimePages: model.averageLifetimePages?.toString() || '',
          averageTonerCost: model.averageTonerCost?.toString() || '',
          averageSparePartCost: model.averageSparePartCost?.toString() || '',
          averageFailureRate: model.averageFailureRate?.toString() || '',
          averageMaintenanceCost: model.averageMaintenanceCost?.toString() || '',
          averagePagesPerMonth: model.averagePagesPerMonth?.toString() || '',
          isColor: model.isColor || false,
          isNetwork: model.isNetwork || false,
          isWireless: model.isWireless || false,
          technicalSpecs: model.technicalSpecs || '',
          isActive: model.isActive !== undefined ? model.isActive : true
        });
      } else if (response.data) {
        const model = response.data;
        setFormData({
          brand: model.brand || '',
          model: model.model || '',
          description: model.description || '',
          averageLifetimePages: model.averageLifetimePages?.toString() || '',
          averageTonerCost: model.averageTonerCost?.toString() || '',
          averageSparePartCost: model.averageSparePartCost?.toString() || '',
          averageFailureRate: model.averageFailureRate?.toString() || '',
          averageMaintenanceCost: model.averageMaintenanceCost?.toString() || '',
          averagePagesPerMonth: model.averagePagesPerMonth?.toString() || '',
          isColor: model.isColor || false,
          isNetwork: model.isNetwork || false,
          isWireless: model.isWireless || false,
          technicalSpecs: model.technicalSpecs || '',
          isActive: model.isActive !== undefined ? model.isActive : true
        });
      } else {
        toast.error('Yazıcı modeli bulunamadı');
        navigate('/printer-models');
      }
    } catch (error) {
      console.error('Error fetching printer model:', error);
      toast.error('Yazıcı modeli yüklenirken hata oluştu');
      navigate('/printer-models');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.brand || !formData.model) {
      toast.error('Lütfen tüm zorunlu alanları doldurun');
      return;
    }

    try {
      setSaving(true);
      const updateData = {
        brand: formData.brand,
        model: formData.model,
        description: formData.description,
        averageLifetimePages: formData.averageLifetimePages ? parseInt(formData.averageLifetimePages) : null,
        averageTonerCost: formData.averageTonerCost ? parseFloat(formData.averageTonerCost) : null,
        averageSparePartCost: formData.averageSparePartCost ? parseFloat(formData.averageSparePartCost) : null,
        averageFailureRate: formData.averageFailureRate ? parseFloat(formData.averageFailureRate) : null,
        averageMaintenanceCost: formData.averageMaintenanceCost ? parseFloat(formData.averageMaintenanceCost) : null,
        averagePagesPerMonth: formData.averagePagesPerMonth ? parseInt(formData.averagePagesPerMonth) : null,
        isColor: formData.isColor,
        isNetwork: formData.isNetwork,
        isWireless: formData.isWireless,
        technicalSpecs: formData.technicalSpecs,
        isActive: formData.isActive
      };

      await api.put(`/printermodel/${id}`, updateData);
      toast.success('Yazıcı modeli başarıyla güncellendi');
      navigate(`/printer-model/${id}`);
    } catch (error) {
      console.error('Error updating printer model:', error);
      toast.error('Yazıcı modeli güncellenirken hata oluştu');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white rounded-lg shadow-md">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900">Yazıcı Modelini Düzenle</h1>
            <button
              onClick={() => navigate(`/printer-model/${id}`)}
              className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors"
            >
              İptal
            </button>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Basic Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Marka *
              </label>
              <input
                type="text"
                name="brand"
                value={formData.brand}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Marka ismi"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Model *
              </label>
              <input
                type="text"
                name="model"
                value={formData.model}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Model ismi"
                required
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Açıklama
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              rows="3"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Model açıklaması"
            />
          </div>

          {/* Performance Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Ortalama Ömür (Sayfa)
              </label>
              <input
                type="number"
                name="averageLifetimePages"
                value={formData.averageLifetimePages}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="0"
                min="0"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Aylık Ortalama Sayfa
              </label>
              <input
                type="number"
                name="averagePagesPerMonth"
                value={formData.averagePagesPerMonth}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="0"
                min="0"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Arıza Oranı (%)
              </label>
              <input
                type="number"
                name="averageFailureRate"
                value={formData.averageFailureRate}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="0.00"
                step="0.01"
                min="0"
                max="100"
              />
            </div>
          </div>

          {/* Cost Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Ortalama Toner Maliyeti (TL)
              </label>
              <input
                type="number"
                name="averageTonerCost"
                value={formData.averageTonerCost}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="0.00"
                step="0.01"
                min="0"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Ortalama Yedek Parça Maliyeti (TL)
              </label>
              <input
                type="number"
                name="averageSparePartCost"
                value={formData.averageSparePartCost}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="0.00"
                step="0.01"
                min="0"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Ortalama Bakım Maliyeti (TL)
              </label>
              <input
                type="number"
                name="averageMaintenanceCost"
                value={formData.averageMaintenanceCost}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="0.00"
                step="0.01"
                min="0"
              />
            </div>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center">
              <input
                type="checkbox"
                name="isColor"
                checked={formData.isColor}
                onChange={handleInputChange}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label className="ml-2 block text-sm text-gray-900">
                Renkli Yazıcı
              </label>
            </div>
            <div className="flex items-center">
              <input
                type="checkbox"
                name="isNetwork"
                checked={formData.isNetwork}
                onChange={handleInputChange}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label className="ml-2 block text-sm text-gray-900">
                Ağ Desteği
              </label>
            </div>
            <div className="flex items-center">
              <input
                type="checkbox"
                name="isWireless"
                checked={formData.isWireless}
                onChange={handleInputChange}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label className="ml-2 block text-sm text-gray-900">
                Kablosuz
              </label>
            </div>
          </div>

          {/* Status */}
          <div className="flex items-center">
            <input
              type="checkbox"
              name="isActive"
              checked={formData.isActive}
              onChange={handleInputChange}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            <label className="ml-2 block text-sm text-gray-900">
              Aktif Model
            </label>
          </div>

          {/* Technical Specifications */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Teknik Özellikler
            </label>
            <textarea
              name="technicalSpecs"
              value={formData.technicalSpecs}
              onChange={handleInputChange}
              rows="6"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Teknik özellikler detayları..."
            />
          </div>

          {/* Submit Button */}
          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={() => navigate(`/printer-model/${id}`)}
              className="px-6 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors"
            >
              İptal
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50"
            >
              {saving ? 'Güncelleniyor...' : 'Güncelle'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditPrinterModel; 