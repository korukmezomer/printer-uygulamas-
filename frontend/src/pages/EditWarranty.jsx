import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { printerApi, supplierApi, warrantyApi } from '../services/api';

const EditWarranty = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [printers, setPrinters] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [formData, setFormData] = useState({
    printerId: '',
    supplierId: '',
    type: '',
    startDate: '',
    endDate: '',
    warrantyProvider: '',
    coverageDetails: '',
    contractNumber: '',
    contractValue: '',
    contactPerson: '',
    contactPhone: '',
    contactEmail: '',
    notes: '',
    status: ''
  });

  useEffect(() => {
    fetchWarranty();
    fetchPrinters();
    fetchSuppliers();
  }, [id]);

  const fetchWarranty = async () => {
    try {
      setLoading(true);
      const response = await warrantyApi.getById(id);
      const warranty = response.data?.success ? response.data.data : response.data;
      
      if (warranty) {
        setFormData({
          printerId: warranty.printerId?.toString() || '',
          supplierId: warranty.supplierId?.toString() || '',
          type: warranty.type || '',
          startDate: warranty.startDate ? new Date(warranty.startDate).toISOString().split('T')[0] : '',
          endDate: warranty.endDate ? new Date(warranty.endDate).toISOString().split('T')[0] : '',
          warrantyProvider: warranty.warrantyProvider || '',
          coverageDetails: warranty.coverageDetails || '',
          contractNumber: warranty.contractNumber || '',
          contractValue: warranty.contractValue?.toString() || '',
          contactPerson: warranty.contactPerson || '',
          contactPhone: warranty.contactPhone || '',
          contactEmail: warranty.contactEmail || '',
          notes: warranty.notes || '',
          status: warranty.status || ''
        });
      }
    } catch (error) {
      console.error('Error fetching warranty:', error);
      toast.error('Garanti bilgileri yüklenirken hata oluştu');
    } finally {
      setLoading(false);
    }
  };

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
      const updateData = {
        startDate: formData.startDate ? new Date(formData.startDate) : null,
        endDate: formData.endDate ? new Date(formData.endDate) : null,
        warrantyProvider: formData.warrantyProvider,
        coverageDetails: formData.coverageDetails,
        type: formData.type,
        status: formData.status,
        contractNumber: formData.contractNumber,
        contractValue: formData.contractValue ? parseFloat(formData.contractValue) : null,
        contactPerson: formData.contactPerson,
        contactPhone: formData.contactPhone,
        contactEmail: formData.contactEmail,
        notes: formData.notes
      };

      await warrantyApi.update(id, updateData);
      toast.success('Garanti başarıyla güncellendi');
      navigate(`/warranty/${id}`);
    } catch (error) {
      console.error('Error updating warranty:', error);
      toast.error('Garanti güncellenirken hata oluştu');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold text-gray-900">Garanti Düzenle</h1>
            <button
              onClick={() => navigate(`/warranty/${id}`)}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded-md hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
            >
              Geri Dön
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Yazıcı Seçimi */}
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
                  <option value="">Yazıcı Seçin</option>
                  {printers.map((printer) => (
                    <option key={printer.id} value={printer.id}>
                      {printer.brand} {printer.model} - {printer.serialNumber}
                    </option>
                  ))}
                </select>
              </div>

              {/* Garanti Tipi */}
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
                  <option value="">Tip Seçin</option>
                  <option value="Manufacturer">Üretici Garantisi</option>
                  <option value="Extended">Uzatılmış Garanti</option>
                  <option value="Service">Servis Garantisi</option>
                  <option value="Parts">Parça Garantisi</option>
                  <option value="Labor">İşçilik Garantisi</option>
                </select>
              </div>

              {/* Başlangıç Tarihi */}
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

              {/* Bitiş Tarihi */}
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

              {/* Garanti Sağlayıcısı */}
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

              {/* Durum */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Durum
                </label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Durum Seçin</option>
                  <option value="Active">Aktif</option>
                  <option value="Expired">Süresi Dolmuş</option>
                  <option value="Pending">Beklemede</option>
                  <option value="Cancelled">İptal Edilmiş</option>
                </select>
              </div>

              {/* Sözleşme Numarası */}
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

              {/* Sözleşme Değeri */}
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

              {/* İletişim Kişisi */}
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

              {/* İletişim Telefonu */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  İletişim Telefonu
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

              {/* İletişim E-posta */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  İletişim E-posta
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

            {/* Kapsam Detayları */}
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

            {/* Notlar */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Notlar
              </label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleInputChange}
                rows="3"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Ek notlar..."
              />
            </div>

            {/* Butonlar */}
            <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
              <button
                type="button"
                onClick={() => navigate(`/warranty/${id}`)}
                className="px-6 py-2 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded-md hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
              >
                İptal
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-6 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {saving ? 'Güncelleniyor...' : 'Güncelle'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditWarranty;
