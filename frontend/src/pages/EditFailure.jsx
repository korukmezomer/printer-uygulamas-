import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { ArrowLeft, Save, AlertTriangle, Printer } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { failureApi, printerApi } from '../services/api';

const EditFailure = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [loadingData, setLoadingData] = useState(true);
  const [failure, setFailure] = useState(null);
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
      const [failureResponse, printersResponse] = await Promise.all([
        failureApi.getById(id),
        printerApi.getAll()
      ]);

      console.log('EditFailure - Failure response:', failureResponse.data);
      console.log('EditFailure - Printers response:', printersResponse.data);

      if (failureResponse.data?.success && failureResponse.data?.data) {
        const failure = failureResponse.data.data;
        setFailure(failure);
        
        // Set form values
        reset({
          printerId: failure.printerId?.toString() || '',
          type: failure.type || '',
          description: failure.description || '',
          failureDate: failure.failureDate ? new Date(failure.failureDate).toISOString().slice(0, 16) : '',
          resolvedDate: failure.resolvedDate ? new Date(failure.resolvedDate).toISOString().slice(0, 16) : '',
          isRecurring: failure.isRecurring || false,
          solution: failure.solution || '',
          technician: failure.technician || '',
          company: failure.company || '',
          severity: failure.severity || '',
          status: failure.status || '',
          repairCost: failure.repairCost?.toString() || '',
          downtimeHours: failure.downtimeHours?.toString() || '',
          errorCode: failure.errorCode || '',
          notes: failure.notes || ''
        });
      } else {
        const failureData = failureResponse.data;
        setFailure(failureData);
        
        reset({
          printerId: failureData?.printerId?.toString() || '',
          type: failureData?.type || '',
          description: failureData?.description || '',
          failureDate: failureData?.failureDate ? new Date(failureData.failureDate).toISOString().slice(0, 16) : '',
          resolvedDate: failureData?.resolvedDate ? new Date(failureData.resolvedDate).toISOString().slice(0, 16) : '',
          isRecurring: failureData?.isRecurring || false,
          solution: failureData?.solution || '',
          technician: failureData?.technician || '',
          company: failureData?.company || '',
          severity: failureData?.severity || '',
          status: failureData?.status || '',
          repairCost: failureData?.repairCost?.toString() || '',
          downtimeHours: failureData?.downtimeHours?.toString() || '',
          errorCode: failureData?.errorCode || '',
          notes: failureData?.notes || ''
        });
      }

      if (printersResponse.data?.success && printersResponse.data?.data) {
        setPrinters(printersResponse.data.data);
      } else {
        setPrinters(printersResponse.data || []);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
      toast.error('Veriler yüklenirken hata oluştu');
      navigate('/failures');
    } finally {
      setLoadingData(false);
      setLoadingPrinters(false);
    }
  };

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      console.log('Sending failure update data:', data);
      
      const failureData = {
        printerId: parseInt(data.printerId),
        type: data.type,
        description: data.description,
        failureDate: data.failureDate ? new Date(data.failureDate).toISOString() : null,
        resolvedDate: data.resolvedDate ? new Date(data.resolvedDate).toISOString() : null,
        isRecurring: data.isRecurring,
        solution: data.solution || null,
        technician: data.technician || null,
        company: data.company || null,
        severity: data.severity,
        status: data.status,
        repairCost: data.repairCost ? parseFloat(data.repairCost) : null,
        downtimeHours: data.downtimeHours ? parseFloat(data.downtimeHours) : null,
        errorCode: data.errorCode || null,
        notes: data.notes || null
      };
      
      const response = await failureApi.update(id, failureData);
      
      if (response.data?.success) {
        toast.success('Arıza başarıyla güncellendi');
        navigate(`/failure/${id}`);
      } else {
        toast.error(response.data?.message || 'Arıza güncellenirken hata oluştu');
      }
    } catch (error) {
      console.error('Error updating failure:', error);
      toast.error('Arıza güncellenirken hata oluştu');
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

  if (!failure) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Arıza kaydı bulunamadı</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigate(`/failure/${id}`)}
            className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Geri
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Arıza Düzenle</h1>
            <p className="text-gray-600">Arıza kaydını düzenleyin</p>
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
                Arıza Türü <span className="text-red-500">*</span>
              </label>
              <select
                id="type"
                {...register('type', {
                  required: 'Arıza tipi gerekli'
                })}
                className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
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

            {/* Severity */}
            <div>
              <label htmlFor="severity" className="block text-sm font-medium text-gray-700 mb-2">
                Önem Derecesi <span className="text-red-500">*</span>
              </label>
              <select
                id="severity"
                {...register('severity', {
                  required: 'Önem derecesi gerekli'
                })}
                className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                  errors.severity ? 'border-red-300' : ''
                }`}
              >
                <option value="">Önem derecesi seçin</option>
                <option value="Low">Düşük</option>
                <option value="Medium">Orta</option>
                <option value="High">Yüksek</option>
                <option value="Critical">Kritik</option>
              </select>
              {errors.severity && (
                <p className="mt-1 text-sm text-red-600">{errors.severity.message}</p>
              )}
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
                <option value="Open">Açık</option>
                <option value="InProgress">Devam Ediyor</option>
                <option value="Resolved">Çözüldü</option>
                <option value="Closed">Kapalı</option>
              </select>
            </div>

            {/* Failure Date */}
            <div>
              <label htmlFor="failureDate" className="block text-sm font-medium text-gray-700 mb-2">
                Arıza Tarihi <span className="text-red-500">*</span>
              </label>
              <input
                id="failureDate"
                type="datetime-local"
                {...register('failureDate', {
                  required: 'Arıza tarihi gerekli'
                })}
                className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                  errors.failureDate ? 'border-red-300' : ''
                }`}
              />
              {errors.failureDate && (
                <p className="mt-1 text-sm text-red-600">{errors.failureDate.message}</p>
              )}
            </div>

            {/* Resolved Date */}
            <div>
              <label htmlFor="resolvedDate" className="block text-sm font-medium text-gray-700 mb-2">
                Çözüm Tarihi
              </label>
              <input
                id="resolvedDate"
                type="datetime-local"
                {...register('resolvedDate')}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            {/* Technician */}
            <div>
              <label htmlFor="technician" className="block text-sm font-medium text-gray-700 mb-2">
                Teknisyen
              </label>
              <input
                id="technician"
                type="text"
                {...register('technician')}
                placeholder="Teknisyen adı"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            {/* Company */}
            <div>
              <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
                Şirket
              </label>
              <input
                id="company"
                type="text"
                {...register('company')}
                placeholder="Şirket adı"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            {/* Repair Cost */}
            <div>
              <label htmlFor="repairCost" className="block text-sm font-medium text-gray-700 mb-2">
                Onarım Maliyeti (TL)
              </label>
              <input
                id="repairCost"
                type="number"
                step="0.01"
                min="0"
                {...register('repairCost')}
                placeholder="0.00"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            {/* Downtime Hours */}
            <div>
              <label htmlFor="downtimeHours" className="block text-sm font-medium text-gray-700 mb-2">
                Kesinti Süresi (Saat)
              </label>
              <input
                id="downtimeHours"
                type="number"
                step="0.1"
                min="0"
                {...register('downtimeHours')}
                placeholder="0.0"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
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
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            {/* Is Recurring */}
            <div>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  {...register('isRecurring')}
                  className="rounded border-gray-300 text-primary-600 shadow-sm focus:border-primary-300 focus:ring focus:ring-primary-200 focus:ring-opacity-50"
                />
                <span className="ml-2 text-sm text-gray-700">Tekrarlayan Arıza</span>
              </label>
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
              className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                errors.description ? 'border-red-300' : ''
              }`}
            />
            {errors.description && (
              <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>
            )}
          </div>

          {/* Solution */}
          <div>
            <label htmlFor="solution" className="block text-sm font-medium text-gray-700 mb-2">
              Çözüm
            </label>
            <textarea
              id="solution"
              {...register('solution')}
              rows={4}
              placeholder="Uygulanan çözümü yazın..."
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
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
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          {/* Submit Button */}
          <div className="flex justify-end space-x-3">
            <button
              type="button"
              onClick={() => navigate(`/failure/${id}`)}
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

export default EditFailure; 