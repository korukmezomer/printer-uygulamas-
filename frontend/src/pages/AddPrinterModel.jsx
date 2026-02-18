import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import api from '../services/api';

const AddPrinterModel = () => {
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    type: '',
    description: '',
    specifications: '',
    notes: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.brand) {
      toast.error('Lütfen tüm zorunlu alanları doldurun');
      return;
    }

    try {
      setSaving(true);
      await api.post('/printermodel', formData);
      toast.success('Yazıcı modeli başarıyla oluşturuldu');
      navigate('/printer-models');
    } catch (error) {
      console.error('Error creating printer model:', error);
      toast.error('Yazıcı modeli oluşturulurken hata oluştu');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="bg-white rounded-lg shadow-md">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900">Yeni Yazıcı Modeli Ekle</h1>
            <button
              onClick={() => navigate('/printer-models')}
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
                İsim *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Model ismi"
                required
              />
            </div>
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
          </div>

          {/* Type */}
          <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                Tür
              </label>
            <select
              name="type"
              value={formData.type}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Tür seçin</option>
              <option value="Laser">Lazer Yazıcı</option>
              <option value="Inkjet">Mürekkep Püskürtmeli Yazıcı</option>
              <option value="Dot Matrix">Nokta Vuruşlu Yazıcı</option>
              <option value="Thermal">Termal Yazıcı</option>
              <option value="3D">3D Yazıcı</option>
              <option value="Other">Diğer</option>
            </select>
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

          {/* Specifications */}
          <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                Teknik Özellikler
              </label>
            <textarea
              name="specifications"
              value={formData.specifications}
              onChange={handleInputChange}
              rows="4"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Teknik özellikler..."
            />
          </div>

          {/* Notes */}
          <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                Notlar
              </label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleInputChange}
              rows="4"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Yazıcı modeli hakkında ek notlar..."
            />
          </div>

          {/* Submit Button */}
          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={() => navigate('/printer-models')}
              className="px-6 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors"
            >
              İptal
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50"
            >
              {saving ? 'Oluşturuluyor...' : 'Yazıcı Modeli Oluştur'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddPrinterModel; 