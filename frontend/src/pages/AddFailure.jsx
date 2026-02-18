import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { ArrowLeft, Save, AlertTriangle, Printer } from 'lucide-react';
import { failureApi, printerApi } from '../services/api';
import toast from 'react-hot-toast';

const AddFailure = () => {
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
      if (response.data.success) {
        setPrinters(response.data.data || []);
      } else {
        toast.error('Yazıcılar yüklenirken hata oluştu');
      }
    } catch (error) {
      console.error('Error fetching printers:', error);
      toast.error('Yazıcılar yüklenirken hata oluştu');
    } finally {
      setLoadingPrinters(false);
    }
  };

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      console.log('Sending failure data:', data);
      
      const failureData = {
        printerId: parseInt(data.printerId),
        type: data.type,
        description: data.description,
        failureDate: new Date(data.failureDate).toISOString(),
        severity: data.severity,
        errorCode: data.errorCode || null,
        notes: data.notes || null
      };
      
      console.log('Gönderilen arıza verisi:', failureData);
      
      const response = await failureApi.create(failureData);
      console.log('Failure create response:', response.data);
      
      if (response.data?.success) {
        toast.success('Arıza başarıyla oluşturuldu');
        navigate('/failures');
      } else {
        toast.error(response.data?.message || 'Arıza oluşturulurken hata oluştu');
      }
    } catch (error) {
      console.error('Error creating failure:', error);
      console.error('Error details:', error.response?.data);
      toast.error('Arıza oluşturulurken hata oluştu');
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
            onClick={() => navigate('/failures')}
            className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Geri
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Yeni Arıza</h1>
            <p className="text-gray-600">Yeni bir arıza kaydı oluşturun</p>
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
                className={`w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500 ${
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

            {/* Failure Type */}
            <div>
              <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-2">
                Arıza Tipi <span className="text-red-500">*</span>
              </label>
              <select
                id="type"
                {...register('type', {
                  required: 'Arıza tipi gerekli'
                })}
                className={`w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500 ${
                  errors.type ? 'border-red-300' : ''
                }`}
              >
                <option value="">Arıza tipi seçin</option>
                <option value="PaperJam">Kağıt Sıkışması</option>
                <option value="TonerIssue">Toner Sorunu</option>
                <option value="NetworkIssue">Ağ Sorunu</option>
                <option value="HardwareFailure">Donanım Arızası</option>
                <option value="SoftwareIssue">Yazılım Sorunu</option>
                <option value="PowerIssue">Güç Sorunu</option>
                <option value="PrintQuality">Yazdırma Kalitesi</option>
                <option value="MechanicalFailure">Mekanik Arıza</option>
                <option value="ElectricalFailure">Elektrik Arızası</option>
                <option value="Other">Diğer</option>
              </select>
              {errors.type && (
                <p className="mt-1 text-sm text-red-600">{errors.type.message}</p>
              )}
            </div>

            {/* Failure Date */}
            <div>
              <label htmlFor="failureDate" className="block text-sm font-medium text-gray-700 mb-2">
                Arıza Tarihi <span className="text-red-500">*</span>
              </label>
              <input
                id="failureDate"
                type="date"
                {...register('failureDate', {
                  required: 'Arıza tarihi gerekli'
                })}
                defaultValue={new Date().toISOString().split('T')[0]}
                className={`w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500 ${
                  errors.failureDate ? 'border-red-300' : ''
                }`}
              />
              {errors.failureDate && (
                <p className="mt-1 text-sm text-red-600">{errors.failureDate.message}</p>
              )}
            </div>

            {/* Severity */}
            <div>
              <label htmlFor="severity" className="block text-sm font-medium text-gray-700 mb-2">
                Önem Derecesi <span className="text-red-500">*</span>
              </label>
              <select
                id="severity"
                {...register('severity')}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
              >
                <option value="Low">Düşük</option>
                <option value="Medium">Orta</option>
                <option value="High">Yüksek</option>
                <option value="Critical">Kritik</option>
              </select>
            </div>

            {/* Error Code */}
            <div>
              <label htmlFor="errorCode" className="block text-sm font-medium text-gray-700 mb-2">
                Hata Kodu
              </label>
              <input
                id="errorCode"
                type="text"
                {...register('errorCode')}
                placeholder="Hata kodu (opsiyonel)"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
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

          {/* Description */}
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
              Arıza Açıklaması <span className="text-red-500">*</span>
            </label>
            <textarea
              id="description"
              {...register('description', {
                required: 'Arıza açıklaması gerekli'
              })}
              rows={4}
              placeholder="Arızanın detaylı açıklamasını yazın..."
              className={`w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500 ${
                errors.description ? 'border-red-300' : ''
              }`}
            />
            {errors.description && (
              <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>
            )}
          </div>

          {/* Notes */}
          <div>
            <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-2">
              Notlar
            </label>
            <textarea
              id="notes"
              {...register('notes')}
              rows={3}
              placeholder="Ek notlar (opsiyonel)"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
            />
          </div>

          {/* Submit Button */}
          <div className="flex justify-end space-x-3">
            <button
              type="button"
              onClick={() => navigate('/failures')}
              className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
            >
              İptal
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700 disabled:opacity-50"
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

export default AddFailure; 