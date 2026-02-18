import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { ArrowLeft, Save, Droplets, Printer } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { tonerUsageApi, printerApi } from '../services/api';

const EditTonerUsage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [loadingData, setLoadingData] = useState(true);
  const [tonerUsage, setTonerUsage] = useState(null);
  const [printers, setPrinters] = useState([]);
  const [loadingPrinters, setLoadingPrinters] = useState(true);
  const [selectedPrinter, setSelectedPrinter] = useState(null);
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
    reset
  } = useForm();

  const selectedPrinterId = watch('printerId');

  useEffect(() => {
    fetchData();
  }, [id]);

  // Watch for printer selection changes
  useEffect(() => {
    if (selectedPrinterId) {
      const printer = printers.find(p => p.id === parseInt(selectedPrinterId));
      setSelectedPrinter(printer);
    } else {
      setSelectedPrinter(null);
    }
  }, [selectedPrinterId, printers]);

  const fetchData = async () => {
    try {
      setLoadingData(true);
      const [tonerUsageResponse, printersResponse] = await Promise.all([
        tonerUsageApi.getById(id),
        printerApi.getAll()
      ]);

      console.log('EditTonerUsage - Toner usage response:', tonerUsageResponse.data);
      console.log('EditTonerUsage - Printers response:', printersResponse.data);

      if (tonerUsageResponse.data?.success && tonerUsageResponse.data?.data) {
        const tonerUsage = tonerUsageResponse.data.data;
        setTonerUsage(tonerUsage);
        
        // Set form values
        reset({
          printerId: tonerUsage.printerId?.toString() || '',
          tonerType: tonerUsage.tonerType || '',
          usageDate: tonerUsage.usageDate ? new Date(tonerUsage.usageDate).toISOString().slice(0, 10) : '',
          pagesPrinted: tonerUsage.pagesPrinted?.toString() || '',
          tonerLevelBefore: tonerUsage.tonerLevelBefore?.toString() || '',
          tonerLevelAfter: tonerUsage.tonerLevelAfter?.toString() || '',
          costPerPage: tonerUsage.costPerPage?.toString() || '',
          notes: tonerUsage.notes || ''
        });
      } else {
        const tonerUsageData = tonerUsageResponse.data;
        setTonerUsage(tonerUsageData);
        
        reset({
          printerId: tonerUsageData?.printerId?.toString() || '',
          tonerType: tonerUsageData?.tonerType || '',
          usageDate: tonerUsageData?.usageDate ? new Date(tonerUsageData.usageDate).toISOString().slice(0, 10) : '',
          pagesPrinted: tonerUsageData?.pagesPrinted?.toString() || '',
          tonerLevelBefore: tonerUsageData?.tonerLevelBefore?.toString() || '',
          tonerLevelAfter: tonerUsageData?.tonerLevelAfter?.toString() || '',
          costPerPage: tonerUsageData?.costPerPage?.toString() || '',
          notes: tonerUsageData?.notes || ''
        });
      }

      if (printersResponse.data?.success && printersResponse.data?.data) {
        setPrinters(printersResponse.data.data);
      } else if (Array.isArray(printersResponse.data)) {
        setPrinters(printersResponse.data || []);
      } else {
        console.log('No printers found or API returned unexpected format');
        setPrinters([]);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
      toast.error('Veriler yüklenirken hata oluştu');
      navigate('/toner-usage');
    } finally {
      setLoadingData(false);
      setLoadingPrinters(false);
    }
  };

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      console.log('Sending toner usage update data:', data);
      
      const tonerUsageData = {
        printerId: parseInt(data.printerId),
        tonerType: data.tonerType,
        usageDate: data.usageDate ? new Date(data.usageDate).toISOString() : new Date().toISOString(),
        pagesPrinted: data.pagesPrinted ? parseInt(data.pagesPrinted) : 0,
        tonerLevelBefore: data.tonerLevelBefore ? parseInt(data.tonerLevelBefore) : null,
        tonerLevelAfter: data.tonerLevelAfter ? parseInt(data.tonerLevelAfter) : null,
        costPerPage: data.costPerPage ? parseFloat(data.costPerPage) : null,
        notes: data.notes || null
      };
      
      const response = await tonerUsageApi.update(id, tonerUsageData);
      
      if (response.data?.success) {
        toast.success('Toner kullanım kaydı başarıyla güncellendi');
        navigate(`/toner-usage/${id}`);
      } else {
        toast.error(response.data?.message || 'Toner kullanım kaydı güncellenirken hata oluştu');
      }
    } catch (error) {
      console.error('Error updating toner usage:', error);
      toast.error('Toner kullanım kaydı güncellenirken hata oluştu');
    } finally {
      setIsLoading(false);
    }
  };

  if (loadingData) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!tonerUsage) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Toner kullanım kaydı bulunamadı</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigate(`/toner-usage/${id}`)}
            className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Geri
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Toner Kullanım Kaydını Düzenle</h1>
            <p className="text-gray-600">Toner kullanım kaydını güncelleyin</p>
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
                className={`w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.printerId ? 'border-red-300' : ''
                }`}
                disabled={loadingPrinters}
              >
                <option value="">Yazıcı seçin</option>
                {printers.map(printer => (
                  <option key={printer.id} value={printer.id}>
                    {printer.printerModelBrand} {printer.printerModelModel} - {printer.serialNumber}
                  </option>
                ))}
              </select>
              {errors.printerId && (
                <p className="mt-1 text-sm text-red-600">{errors.printerId.message}</p>
              )}
            </div>

            {/* Toner Type */}
            <div>
              <label htmlFor="tonerType" className="block text-sm font-medium text-gray-700 mb-2">
                Toner Türü <span className="text-red-500">*</span>
              </label>
              <input
                id="tonerType"
                type="text"
                {...register('tonerType', {
                  required: 'Toner türü gerekli'
                })}
                className={`w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.tonerType ? 'border-red-300' : ''
                }`}
                placeholder="örn: Siyah, Cyan, Magenta, Sarı"
              />
              {errors.tonerType && (
                <p className="mt-1 text-sm text-red-600">{errors.tonerType.message}</p>
              )}
            </div>

            {/* Usage Date */}
            <div>
              <label htmlFor="usageDate" className="block text-sm font-medium text-gray-700 mb-2">
                Kullanım Tarihi <span className="text-red-500">*</span>
              </label>
              <input
                id="usageDate"
                type="date"
                {...register('usageDate', {
                  required: 'Kullanım tarihi gerekli'
                })}
                className={`w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.usageDate ? 'border-red-300' : ''
                }`}
              />
              {errors.usageDate && (
                <p className="mt-1 text-sm text-red-600">{errors.usageDate.message}</p>
              )}
            </div>

            {/* Pages Printed */}
            <div>
              <label htmlFor="pagesPrinted" className="block text-sm font-medium text-gray-700 mb-2">
                Basılan Sayfa Sayısı
              </label>
              <input
                id="pagesPrinted"
                type="number"
                {...register('pagesPrinted', {
                  min: { value: 0, message: 'Sayfa sayısı 0\'dan küçük olamaz' }
                })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Basılan sayfa sayısı"
                min="0"
              />
            </div>

            {/* Toner Levels */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="tonerLevelBefore" className="block text-sm font-medium text-gray-700 mb-2">
                  Önceki Toner Seviyesi (%)
                </label>
                <input
                  id="tonerLevelBefore"
                  type="number"
                  {...register('tonerLevelBefore', {
                    min: { value: 0, message: 'Seviye 0\'dan küçük olamaz' },
                    max: { value: 100, message: 'Seviye 100\'den büyük olamaz' }
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="0-100"
                  min="0"
                  max="100"
                />
              </div>
              <div>
                <label htmlFor="tonerLevelAfter" className="block text-sm font-medium text-gray-700 mb-2">
                  Sonraki Toner Seviyesi (%)
                </label>
                <input
                  id="tonerLevelAfter"
                  type="number"
                  {...register('tonerLevelAfter', {
                    min: { value: 0, message: 'Seviye 0\'dan küçük olamaz' },
                    max: { value: 100, message: 'Seviye 100\'den büyük olamaz' }
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="0-100"
                  min="0"
                  max="100"
                />
              </div>
            </div>

            {/* Cost per Page */}
            <div>
              <label htmlFor="costPerPage" className="block text-sm font-medium text-gray-700 mb-2">
                Sayfa Başına Maliyet (TL)
              </label>
              <input
                id="costPerPage"
                type="number"
                {...register('costPerPage', {
                  min: { value: 0, message: 'Maliyet 0\'dan küçük olamaz' }
                })}
                step="0.01"
                min="0"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="0.00"
              />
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

          {/* Notes */}
          <div>
            <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-2">
              Notlar
            </label>
            <textarea
              id="notes"
              {...register('notes')}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Ek notlar..."
            />
          </div>

          {/* Submit Button */}
          <div className="flex justify-end space-x-4">
            <button
              type="button"
              onClick={() => navigate(`/toner-usage/${id}`)}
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

export default EditTonerUsage; 