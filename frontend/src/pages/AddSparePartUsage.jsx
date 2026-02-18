import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { ArrowLeft, Save, Package, Printer, Wrench } from 'lucide-react';
import { sparePartUsageApi, sparePartApi, printerApi } from '../services/api';
import toast from 'react-hot-toast';

const AddSparePartUsage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [loadingData, setLoadingData] = useState(true);
  const [spareParts, setSpareParts] = useState([]);
  const [printers, setPrinters] = useState([]);
  const [selectedSparePart, setSelectedSparePart] = useState(null);
  const [selectedPrinter, setSelectedPrinter] = useState(null);
  const navigate = useNavigate();
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue
  } = useForm();

  const selectedSparePartId = watch('sparePartId');
  const selectedPrinterId = watch('printerId');

  useEffect(() => {
    fetchData();
  }, []);

  // Watch for spare part selection changes
  useEffect(() => {
    if (selectedSparePartId) {
      const sparePart = spareParts.find(sp => sp.id === parseInt(selectedSparePartId));
      setSelectedSparePart(sparePart);
    } else {
      setSelectedSparePart(null);
    }
  }, [selectedSparePartId, spareParts]);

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
      const [sparePartsResponse, printersResponse] = await Promise.all([
        sparePartApi.getAll(),
        printerApi.getAll()
      ]);

      if (sparePartsResponse.data?.success && sparePartsResponse.data?.data) {
        setSpareParts(sparePartsResponse.data.data);
      } else if (Array.isArray(sparePartsResponse.data)) {
        setSpareParts(sparePartsResponse.data);
      }

      if (printersResponse.data?.success && printersResponse.data?.data) {
        setPrinters(printersResponse.data.data);
      } else if (Array.isArray(printersResponse.data)) {
        setPrinters(printersResponse.data);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
      toast.error('Veriler yüklenirken hata oluştu');
    } finally {
      setLoadingData(false);
    }
  };

  const onSubmit = async (data) => {
    setIsLoading(true);

    try {
      const createData = {
        sparePartId: parseInt(data.sparePartId),
        printerId: parseInt(data.printerId),
        installDate: new Date(data.installDate).toISOString(),
        cost: parseFloat(data.cost),
        technician: data.technician || null,
        company: data.company || null,
        reason: data.reason || null,
        notes: data.notes || null
      };

      console.log('Create Data:', createData);

      const response = await sparePartUsageApi.create(createData);
      
      if (response.data?.success) {
        toast.success('Yedek parça kullanım kaydı başarıyla oluşturuldu');
        navigate('/spare-part-usage');
      } else {
        toast.error(response.data?.message || 'Yedek parça kullanım kaydı oluşturulurken hata oluştu');
      }
    } catch (error) {
      console.error('Error creating spare part usage:', error);
      toast.error('Yedek parça kullanım kaydı oluşturulurken hata oluştu');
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
            onClick={() => navigate('/spare-part-usage')}
            className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Geri
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Yeni Yedek Parça Kullanımı</h1>
            <p className="text-gray-600">Yedek parça kullanım kaydı oluşturun</p>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="bg-white shadow rounded-lg">
        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Spare Part Selection */}
            <div>
              <label htmlFor="sparePartId" className="block text-sm font-medium text-gray-700 mb-2">
                Yedek Parça <span className="text-red-500">*</span>
              </label>
              <select
                id="sparePartId"
                {...register('sparePartId', {
                  required: 'Yedek parça seçimi gerekli'
                })}
                className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                  errors.sparePartId ? 'border-red-300' : ''
                }`}
                disabled={loadingData}
              >
                <option value="">Yedek parça seçin</option>
                {spareParts.map(sparePart => (
                  <option key={sparePart.id} value={sparePart.id}>
                    {sparePart.name} - {sparePart.brand} {sparePart.model} ({sparePart.partNumber})
                  </option>
                ))}
              </select>
              {errors.sparePartId && (
                <p className="mt-1 text-sm text-red-600">{errors.sparePartId.message}</p>
              )}
            </div>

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
                disabled={loadingData}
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

            {/* Install Date */}
            <div>
              <label htmlFor="installDate" className="block text-sm font-medium text-gray-700 mb-2">
                Kurulum Tarihi <span className="text-red-500">*</span>
              </label>
              <input
                id="installDate"
                type="datetime-local"
                {...register('installDate', {
                  required: 'Kurulum tarihi gerekli'
                })}
                className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                  errors.installDate ? 'border-red-300' : ''
                }`}
              />
              {errors.installDate && (
                <p className="mt-1 text-sm text-red-600">{errors.installDate.message}</p>
              )}
            </div>

            {/* Cost */}
            <div>
              <label htmlFor="cost" className="block text-sm font-medium text-gray-700 mb-2">
                Maliyet (TL) <span className="text-red-500">*</span>
              </label>
              <input
                id="cost"
                type="number"
                {...register('cost', {
                  required: 'Maliyet gerekli',
                  min: { value: 0, message: 'Maliyet 0\'dan küçük olamaz' }
                })}
                step="0.01"
                min="0"
                className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                  errors.cost ? 'border-red-300' : ''
                }`}
                placeholder="0.00"
              />
              {errors.cost && (
                <p className="mt-1 text-sm text-red-600">{errors.cost.message}</p>
              )}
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
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Teknisyen adı"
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
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Şirket adı"
              />
            </div>

            {/* Reason */}
            <div>
              <label htmlFor="reason" className="block text-sm font-medium text-gray-700 mb-2">
                Değişim Nedeni
              </label>
              <input
                id="reason"
                type="text"
                {...register('reason')}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Bakım, Onarım, Değişim vb."
              />
            </div>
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
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Ek notlar..."
            />
          </div>

          {/* Selected Spare Part Information */}
          {selectedSparePart && (
            <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
              <div className="flex items-center space-x-2 mb-3">
                <Package className="h-5 w-5 text-primary-600" />
                <h4 className="text-sm font-medium text-gray-900">Seçilen Yedek Parça Bilgileri</h4>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
                <div>
                  <span className="font-medium text-gray-700">Parça Adı:</span>
                  <p className="text-gray-900">{selectedSparePart.name}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Marka/Model:</span>
                  <p className="text-gray-900">{selectedSparePart.brand} {selectedSparePart.model}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Parça Numarası:</span>
                  <p className="text-gray-900">{selectedSparePart.partNumber}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Parça Türü:</span>
                  <p className="text-gray-900">{selectedSparePart.type}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Birim Maliyet:</span>
                  <p className="text-gray-900">₺{selectedSparePart.unitCost?.toFixed(2)}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Mevcut Stok:</span>
                  <p className="text-gray-900">{selectedSparePart.currentStock}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Uyumlu Yazıcı:</span>
                  <p className="text-gray-900">{selectedSparePart.forPrinterModelName}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Tedarikçi:</span>
                  <p className="text-gray-900">{selectedSparePart.supplierName}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Beklenen Ömür:</span>
                  <p className="text-gray-900">{selectedSparePart.expectedLifetime} ay</p>
                </div>
              </div>
            </div>
          )}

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
              onClick={() => navigate('/spare-part-usage')}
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

export default AddSparePartUsage; 