import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { printerApi, supplierApi, warrantyApi } from '../services/api';

const AddWarranty = () => {
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);
  const [printers, setPrinters] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [formData, setFormData] = useState({
    printerId: '',
    supplierId: '',
    type: '',
    startDate: new Date().toISOString().split('T')[0], // Bugünün tarihi
    endDate: '',
    warrantyProvider: '',
    coverageDetails: '',
    contractNumber: '',
    contractValue: '',
    contactPerson: '',
    contactPhone: '',
    contactEmail: '',
    notes: ''
  });

  useEffect(() => {
    fetchPrinters();
    fetchSuppliers();
  }, []);

  const fetchPrinters = async () => {
    try {
      const response = await printerApi.getAll();
      if (response.data?.success && response.data?.data) {
        setPrinters(response.data.data);
      } else if (Array.isArray(response.data)) {
        setPrinters(response.data);
      } else {
        console.error('Unexpected printer data format:', response.data);
        setPrinters([]);
      }
    } catch (error) {
      console.error('Error fetching printers:', error);
      toast.error('Yazıcılar yüklenirken hata oluştu');
    }
  };

  const fetchSuppliers = async () => {
    try {
      const response = await supplierApi.getAll();
      if (response.data?.success && response.data?.data) {
        setSuppliers(response.data.data);
      } else if (Array.isArray(response.data)) {
        setSuppliers(response.data);
      } else {
        console.error('Unexpected supplier data format:', response.data);
        setSuppliers([]);
      }
    } catch (error) {
      console.error('Error fetching suppliers:', error);
      toast.error('Tedarikçiler yüklenirken hata oluştu');
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.printerId || !formData.type || !formData.startDate || !formData.warrantyProvider) {
      toast.error('Lütfen tüm zorunlu alanları doldurun');
      return;
    }

    try {
      setSaving(true);
      const createData = {
        printerId: parseInt(formData.printerId),
        startDate: formData.startDate,
        endDate: formData.endDate,
        warrantyProvider: formData.warrantyProvider,
        coverageDetails: formData.coverageDetails,
        type: formData.type,
        contractNumber: formData.contractNumber,
        contractValue: formData.contractValue ? parseFloat(formData.contractValue) : null,
        contactPerson: formData.contactPerson,
        contactPhone: formData.contactPhone,
        contactEmail: formData.contactEmail,
        notes: formData.notes
      };

      await warrantyApi.create(createData);
      toast.success('Garanti başarıyla oluşturuldu');
      navigate('/warranties');
    } catch (error) {
      console.error('Error creating warranty:', error);
      toast.error('Garanti oluşturulurken hata oluştu');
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
            <h1 className="text-2xl font-bold text-gray-900">Yeni Garanti Ekle</h1>
                          <button
                onClick={() => navigate('/warranties')}
                className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors"
              >
                İptal
              </button>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Printer Selection */}
          <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                Yazıcı *
              </label>
            <select
              name="printerId"
              value={formData.printerId}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="">Yazıcı seçin</option>
              {printers.map(printer => (
                <option key={printer.id} value={printer.id}>
                  {printer.printerModelBrand && printer.printerModelModel ? `${printer.printerModelBrand} ${printer.printerModelModel}` : 'Bilinmeyen Model'} - {printer.serialNumber || 'Seri No Yok'}
                </option>
              ))}
            </select>
          </div>

          {/* Warranty Type and Supplier */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Garanti Tipi *
              </label>
              <select
                name="type"
                value={formData.type}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              >
                <option value="">Garanti tipi seçin</option>
                <option value="Manufacturer">Üretici Garantisi</option>
                <option value="Extended">Uzatılmış Garanti</option>
                <option value="Service">Servis Garantisi</option>
                <option value="Parts">Parça Garantisi</option>
                <option value="Labor">İşçilik Garantisi</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Garanti Sağlayıcısı *
              </label>
              <input
                type="text"
                name="warrantyProvider"
                value={formData.warrantyProvider}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Garanti sağlayıcısı adı"
                required
              />
            </div>
          </div>

          {/* Date Range */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Başlangıç Tarihi *
              </label>
              <input
                type="date"
                name="startDate"
                value={formData.startDate}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Bitiş Tarihi
              </label>
              <input
                type="date"
                name="endDate"
                value={formData.endDate}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Contract Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Sözleşme Numarası
              </label>
              <input
                type="text"
                name="contractNumber"
                value={formData.contractNumber}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Sözleşme numarası"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Sözleşme Değeri (TL)
              </label>
              <input
                type="number"
                name="contractValue"
                value={formData.contractValue}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="0.00"
                step="0.01"
                min="0"
              />
            </div>
          </div>

          {/* Contact Information */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                İletişim Kişisi
              </label>
              <input
                type="text"
                name="contactPerson"
                value={formData.contactPerson}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="İletişim kişisi adı"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Telefon
              </label>
              <input
                type="tel"
                name="contactPhone"
                value={formData.contactPhone}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Telefon numarası"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                E-posta
              </label>
              <input
                type="email"
                name="contactEmail"
                value={formData.contactEmail}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="E-posta adresi"
              />
            </div>
          </div>

          {/* Coverage Details */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Kapsam Detayları
            </label>
            <textarea
              name="coverageDetails"
              value={formData.coverageDetails}
              onChange={handleInputChange}
              rows="3"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Garanti kapsamı detayları..."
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
                              placeholder="Garanti hakkında ek notlar..."
            />
          </div>

          {/* Submit Button */}
          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={() => navigate('/warranties')}
              className="px-6 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors"
            >
              İptal
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50"
            >
              {saving ? 'Oluşturuluyor...' : 'Garanti Oluştur'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddWarranty; 