import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { Wrench, Save, ArrowLeft, Printer, Info } from 'lucide-react';
import toast from 'react-hot-toast';
import { printerApi, maintenanceApi } from '../services/api';

const EditMaintenance = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [loadingData, setLoadingData] = useState(true);
  const [maintenance, setMaintenance] = useState(null);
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
      const [maintenanceResponse, printersResponse] = await Promise.all([
        maintenanceApi.getById(id),
        printerApi.getAll()
      ]);

      if (maintenanceResponse.data.success) {
        const maintenance = maintenanceResponse.data.data;
        setMaintenance(maintenance);
        
        // Set form values
        reset({
          printerId: maintenance.printerId?.toString(),
          type: maintenance.type,
          description: maintenance.description,
          maintenanceDate: maintenance.maintenanceDate ? new Date(maintenance.maintenanceDate).toISOString().slice(0, 16) : '',
          nextMaintenanceDate: maintenance.nextMaintenanceDate ? new Date(maintenance.nextMaintenanceDate).toISOString().slice(0, 16) : '',
          technician: maintenance.technician || '',
          cost: maintenance.cost?.toString() || '',
          notes: maintenance.notes || '',
          status: maintenance.status || 'Scheduled'
        });
      } else {
        toast.error('Bakım kaydı bulunamadı');
        navigate('/maintenance');
        return;
      }

      if (printersResponse.data.success) {
        setPrinters(printersResponse.data.data || []);
      } else {
        toast.error('Yazıcılar yüklenirken hata oluştu');
      }
    } catch (error) {
      console.error('Error fetching data:', error);
      toast.error('Veriler yüklenirken hata oluştu');
      navigate('/maintenance');
    } finally {
      setLoadingData(false);
      setLoadingPrinters(false);
    }
  };

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      console.log('Sending maintenance update data:', data);
      
      const response = await maintenanceApi.update(id, {
        printerId: parseInt(data.printerId),
        type: data.type,
        description: data.description,
        maintenanceDate: data.maintenanceDate ? new Date(data.maintenanceDate).toISOString() : null,
        nextMaintenanceDate: data.nextMaintenanceDate ? new Date(data.nextMaintenanceDate).toISOString() : null,
        technician: data.technician,
        cost: data.cost ? parseFloat(data.cost) : null,
        notes: data.notes || '',
        status: data.status
      });

      console.log('API Response:', response.data);

      if (response.data.success) {
        toast.success('Bakım kaydı başarıyla güncellendi!');
        navigate(`/maintenance/${id}`);
      } else {
        toast.error(response.data.message || 'Bakım kaydı güncellenirken bir hata oluştu');
      }
    } catch (error) {
      console.error('Error updating maintenance:', error);
      console.error('Error response:', error.response?.data);
      
      if (error.response?.status === 401) {
        toast.error('Oturum süreniz dolmuş. Lütfen tekrar giriş yapın.');
        navigate('/login');
      } else if (error.response?.data?.message) {
        toast.error(error.response.data.message);
      } else {
        toast.error('Bakım kaydı güncellenirken bir hata oluştu. Lütfen tekrar deneyin.');
      }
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

  if (!maintenance) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Bakım kaydı bulunamadı</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigate(`/maintenance/${id}`)}
            className="flex items-center text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Geri Dön
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Bakım Kaydını Düzenle</h1>
            <p className="mt-1 text-sm text-gray-500">
              Bakım kaydı bilgilerini güncelleyin
            </p>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Bakım Bilgileri</h3>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Printer */}
            <div>
              <label htmlFor="printerId" className="block text-sm font-medium text-gray-700 mb-1">
                Yazıcı *
              </label>
              <select
                id="printerId"
                {...register('printerId', {
                  required: 'Yazıcı seçimi gerekli'
                })}
                className={`w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                  errors.printerId ? 'border-red-300' : 'border-gray-300'
                }`}
                disabled={loadingPrinters}
              >
                <option value="">Yazıcı seçin</option>
                {printers.map((printer) => (
                  <option key={printer.id} value={printer.id}>
                    {printer.printerModelBrand} {printer.printerModelModel} - {printer.serialNumber}
                  </option>
                ))}
              </select>
              {errors.printerId && (
                <p className="mt-1 text-sm text-red-600">{errors.printerId.message}</p>
              )}
            </div>

            {/* Maintenance Type */}
            <div>
              <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-1">
                Bakım Türü *
              </label>
              <select
                id="type"
                {...register('type', {
                  required: 'Bakım türü gerekli'
                })}
                className={`w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                  errors.type ? 'border-red-300' : 'border-gray-300'
                }`}
              >
                <option value="">Bakım türü seçin</option>
                <option value="Preventive">Önleyici Bakım</option>
                <option value="Corrective">Düzeltici Bakım</option>
                <option value="Emergency">Acil Bakım</option>
                <option value="Routine">Rutin Bakım</option>
              </select>
              {errors.type && (
                <p className="mt-1 text-sm text-red-600">{errors.type.message}</p>
              )}
            </div>

            {/* Maintenance Date */}
            <div>
              <label htmlFor="maintenanceDate" className="block text-sm font-medium text-gray-700 mb-1">
                Bakım Tarihi *
              </label>
              <input
                id="maintenanceDate"
                type="datetime-local"
                {...register('maintenanceDate', {
                  required: 'Bakım tarihi gerekli'
                })}
                className={`w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                  errors.maintenanceDate ? 'border-red-300' : 'border-gray-300'
                }`}
              />
              {errors.maintenanceDate && (
                <p className="mt-1 text-sm text-red-600">{errors.maintenanceDate.message}</p>
              )}
            </div>

            {/* Next Maintenance Date */}
            <div>
              <label htmlFor="nextMaintenanceDate" className="block text-sm font-medium text-gray-700 mb-1">
                Sonraki Bakım Tarihi
              </label>
              <input
                id="nextMaintenanceDate"
                type="datetime-local"
                {...register('nextMaintenanceDate')}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>

            {/* Technician */}
            <div>
              <label htmlFor="technician" className="block text-sm font-medium text-gray-700 mb-1">
                Teknisyen
              </label>
              <input
                id="technician"
                type="text"
                {...register('technician')}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="Teknisyen adı"
              />
            </div>

            {/* Cost */}
            <div>
              <label htmlFor="cost" className="block text-sm font-medium text-gray-700 mb-1">
                Maliyet (TL)
              </label>
              <input
                id="cost"
                type="number"
                step="0.01"
                min="0"
                {...register('cost')}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="0.00"
              />
            </div>

            {/* Status */}
            <div>
              <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">
                Durum
              </label>
              <select
                id="status"
                {...register('status')}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="Scheduled">Planlandı</option>
                <option value="InProgress">Devam Ediyor</option>
                <option value="Completed">Tamamlandı</option>
                <option value="Cancelled">İptal Edildi</option>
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

          {/* Description */}
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
              Açıklama *
            </label>
            <textarea
              id="description"
              rows="4"
              {...register('description', {
                required: 'Açıklama gerekli'
              })}
              className={`w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                errors.description ? 'border-red-300' : 'border-gray-300'
              }`}
              placeholder="Bakım açıklaması..."
            />
            {errors.description && (
              <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>
            )}
          </div>

          {/* Notes */}
          <div>
            <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-1">
              Notlar
            </label>
            <textarea
              id="notes"
              rows="3"
              {...register('notes')}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="Ek notlar..."
            />
          </div>

          {/* Submit Button */}
          <div className="flex justify-end space-x-4">
            <button
              type="button"
              onClick={() => navigate(`/maintenance/${id}`)}
              className="px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
            >
              İptal
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
              ) : (
                <Save className="h-5 w-5 mr-2" />
              )}
              Bakım Kaydını Güncelle
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditMaintenance; 