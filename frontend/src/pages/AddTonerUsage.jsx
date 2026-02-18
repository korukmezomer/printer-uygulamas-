import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { ArrowLeft, Save, Droplets, Printer } from 'lucide-react';
import { printerApi, tonerUsageApi } from '../services/api';
import toast from 'react-hot-toast';

const AddTonerUsage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [printers, setPrinters] = useState([]);
  const [loadingPrinters, setLoadingPrinters] = useState(true);
  const [selectedPrinter, setSelectedPrinter] = useState(null);
  const navigate = useNavigate();
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue
  } = useForm();

  const selectedPrinterId = watch('printerId');

  useEffect(() => {
    fetchPrinters();
  }, []);

  // Watch for printer selection changes
  useEffect(() => {
    if (selectedPrinterId) {
      const printer = printers.find(p => p.id === parseInt(selectedPrinterId));
      setSelectedPrinter(printer);
    } else {
      setSelectedPrinter(null);
    }
  }, [selectedPrinterId, printers]);

  const fetchPrinters = async () => {
    try {
      setLoadingPrinters(true);
      const response = await printerApi.getAll();
      console.log('AddTonerUsage - Printers response:', response.data);
      
      if (response.data?.success && response.data?.data) {
        setPrinters(response.data.data || []);
      } else if (Array.isArray(response.data)) {
        setPrinters(response.data || []);
      } else {
        console.log('No printers found or API returned unexpected format');
        setPrinters([]);
      }
    } catch (error) {
      console.error('Error fetching printers:', error);
      console.error('Error response:', error.response?.data);
      toast.error('Yazıcılar yüklenirken hata oluştu');
      setPrinters([]);
    } finally {
      setLoadingPrinters(false);
    }
  };

  const onSubmit = async (data) => {
    setIsLoading(true);

    try {
      const tonerUsageData = {
        printerId: parseInt(data.printerId),
        tonerModel: data.tonerModel,
        tonerBrand: data.tonerBrand,
        pagesPrinted: parseInt(data.pagesPrinted),
        expectedPages: parseInt(data.expectedPages),
        tonerCost: data.tonerCost ? parseFloat(data.tonerCost) : 0,
        status: data.status,
        usageDate: data.installationDate ? new Date(data.installationDate).toISOString() : new Date().toISOString()
      };

      console.log('AddTonerUsage - Sending data:', tonerUsageData);
      
      const response = await tonerUsageApi.create(tonerUsageData);
      console.log('AddTonerUsage - Create response:', response.data);

      if (response.data?.success) {
        toast.success('Toner kullanım kaydı başarıyla oluşturuldu');
        navigate('/toner-usage');
      } else {
        toast.error(response.data?.message || 'Toner kullanım kaydı oluşturulurken hata oluştu');
      }
    } catch (error) {
      console.error('Error creating toner usage:', error);
      console.error('Error response:', error.response?.data);
      toast.error('Toner kullanım kaydı oluşturulurken hata oluştu');
    } finally {
      setIsLoading(false);
    }
  };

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
            <h1 className="text-2xl font-bold text-gray-900">Yeni Toner Kullanım Kaydı</h1>
            <p className="text-gray-600">Toner kullanım kaydı oluşturun</p>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="bg-white shadow rounded-lg">
        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Printer Selection */}
            <div>
              <label htmlFor="printerId" className="block text-sm font-medium text-gray-700 mb-2">
                Yazıcı <span className="text-red-500">*</span>
              </label>
              <select
                id="printerId"
                {...register('printerId', {
                  required: 'Yazıcı seçimi gerekli'
                })}
                className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                  errors.printerId ? 'border-red-300' : ''
                }`}
                disabled={loadingPrinters}
              >
                <option value="">Yazıcı seçin</option>
                {(printers || []).map(printer => (
                  <option key={printer.id} value={printer.id}>
                    {printer.printerModelBrand} {printer.printerModelModel} - {printer.serialNumber}
                  </option>
                ))}
              </select>
              {errors.printerId && (
                <p className="mt-1 text-sm text-red-600">{errors.printerId.message}</p>
              )}
            </div>

            {/* Toner Brand */}
            <div>
              <label htmlFor="tonerBrand" className="block text-sm font-medium text-gray-700 mb-2">
                Toner Markası <span className="text-red-500">*</span>
              </label>
              <input
                id="tonerBrand"
                type="text"
                {...register('tonerBrand', {
                  required: 'Toner markası gerekli'
                })}
                className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                  errors.tonerBrand ? 'border-red-300' : ''
                }`}
                placeholder="Toner markası"
              />
              {errors.tonerBrand && (
                <p className="mt-1 text-sm text-red-600">{errors.tonerBrand.message}</p>
              )}
            </div>

            {/* Toner Model */}
            <div>
              <label htmlFor="tonerModel" className="block text-sm font-medium text-gray-700 mb-2">
                Toner Modeli <span className="text-red-500">*</span>
              </label>
              <input
                id="tonerModel"
                type="text"
                {...register('tonerModel', {
                  required: 'Toner modeli gerekli'
                })}
                className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                  errors.tonerModel ? 'border-red-300' : ''
                }`}
                placeholder="Toner modeli"
              />
              {errors.tonerModel && (
                <p className="mt-1 text-sm text-red-600">{errors.tonerModel.message}</p>
              )}
            </div>

            {/* Pages Printed */}
            <div>
              <label htmlFor="pagesPrinted" className="block text-sm font-medium text-gray-700 mb-2">
                Basılan Sayfa Sayısı <span className="text-red-500">*</span>
              </label>
              <input
                id="pagesPrinted"
                type="number"
                {...register('pagesPrinted', {
                  required: 'Basılan sayfa sayısı gerekli',
                  min: { value: 0, message: 'Sayfa sayısı 0\'dan küçük olamaz' }
                })}
                min="0"
                className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                  errors.pagesPrinted ? 'border-red-300' : ''
                }`}
                placeholder="0"
              />
              {errors.pagesPrinted && (
                <p className="mt-1 text-sm text-red-600">{errors.pagesPrinted.message}</p>
              )}
            </div>

            {/* Expected Pages */}
            <div>
              <label htmlFor="expectedPages" className="block text-sm font-medium text-gray-700 mb-2">
                Beklenen Sayfa Sayısı
              </label>
              <input
                id="expectedPages"
                type="number"
                {...register('expectedPages', {
                  min: { value: 0, message: 'Sayfa sayısı 0\'dan küçük olamaz' }
                })}
                min="0"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="0"
              />
            </div>

            {/* Installation Date */}
            <div>
              <label htmlFor="installationDate" className="block text-sm font-medium text-gray-700 mb-2">
                Kurulum Tarihi <span className="text-red-500">*</span>
              </label>
              <input
                id="installationDate"
                type="datetime-local"
                {...register('installationDate', {
                  required: 'Kurulum tarihi gerekli'
                })}
                className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                  errors.installationDate ? 'border-red-300' : ''
                }`}
              />
              {errors.installationDate && (
                <p className="mt-1 text-sm text-red-600">{errors.installationDate.message}</p>
              )}
            </div>

            {/* Replacement Date */}
            <div>
              <label htmlFor="replacementDate" className="block text-sm font-medium text-gray-700 mb-2">
                Değiştirme Tarihi
              </label>
              <input
                id="replacementDate"
                type="datetime-local"
                {...register('replacementDate')}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            {/* Toner Cost */}
            <div>
              <label htmlFor="tonerCost" className="block text-sm font-medium text-gray-700 mb-2">
                Toner Maliyeti (TL)
              </label>
              <input
                id="tonerCost"
                type="number"
                {...register('tonerCost', {
                  min: { value: 0, message: 'Maliyet 0\'dan küçük olamaz' }
                })}
                step="0.01"
                min="0"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="0.00"
              />
            </div>

            {/* Status */}
            <div>
              <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-2">
                Durum
              </label>
              <select
                id="status"
                {...register('status')}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="InUse">Kullanımda</option>
                <option value="Replaced">Değiştirildi</option>
                <option value="Empty">Boş</option>
              </select>
            </div>
          </div>

          {/* Selected Printer Information */}
          {selectedPrinter && (
            <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
              <div className="flex items-center space-x-2 mb-3">
                <Printer className="h-5 w-5 text-primary-600" />
                <h4 className="text-sm font-medium text-gray-900">Seçilen Yazıcı Bilgileri</h4>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
                <div>
                  <span className="font-medium text-gray-700">Marka/Model:</span>
                  <p className="text-gray-900">{selectedPrinter.printerModelBrand} {selectedPrinter.printerModelModel}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Seri No:</span>
                  <p className="text-gray-900">{selectedPrinter.serialNumber}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Durum:</span>
                  <p className="text-gray-900">{selectedPrinter.status}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Mevcut Konum:</span>
                  <p className="text-gray-900">{selectedPrinter.departmentOrRoom}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Toplam Sayfa:</span>
                  <p className="text-gray-900">{selectedPrinter.totalPagesPrinted?.toLocaleString() || '0'}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Son Bakım Tarihi:</span>
                  <p className="text-gray-900">{new Date(selectedPrinter.lastMaintenanceDate).toLocaleDateString('tr-TR')}</p>
                </div>
                {selectedPrinter.printerModelIsColor !== null && (
                  <div>
                    <span className="font-medium text-gray-700">Renkli:</span>
                    <p className="text-gray-900">{selectedPrinter.printerModelIsColor ? 'Evet' : 'Hayır'}</p>
                  </div>
                )}
                {selectedPrinter.printerModelIsNetwork !== null && (
                  <div>
                    <span className="font-medium text-gray-700">Ağ Yazıcısı:</span>
                    <p className="text-gray-900">{selectedPrinter.printerModelIsNetwork ? 'Evet' : 'Hayır'}</p>
                  </div>
                )}
                {selectedPrinter.printerModelIsWireless !== null && (
                  <div>
                    <span className="font-medium text-gray-700">Kablosuz:</span>
                    <p className="text-gray-900">{selectedPrinter.printerModelIsWireless ? 'Evet' : 'Hayır'}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Submit Button */}
          <div className="flex justify-end space-x-4">
            <button
              type="button"
              onClick={() => navigate('/toner-usage')}
              className="px-6 py-2 text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
            >
              İptal
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="inline-flex items-center px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Kaydediliyor...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4 mr-2" />
                  Kaydet
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddTonerUsage; 