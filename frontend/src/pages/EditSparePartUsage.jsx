import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { ArrowLeft, Save, Package, Printer, Wrench } from 'lucide-react';
import { sparePartUsageApi, sparePartApi, printerApi } from '../services/api';
import toast from 'react-hot-toast';

const EditSparePartUsage = () => {
  const { id } = useParams();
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
    setValue,
    reset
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
      const [sparePartUsageResponse, sparePartsResponse, printersResponse] = await Promise.all([
        sparePartUsageApi.getById(id),
        sparePartApi.getAll(),
        printerApi.getAll()
      ]);

      // Set spare parts and printers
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

      // Set form data
      if (sparePartUsageResponse.data?.success && sparePartUsageResponse.data?.data) {
        const sparePartUsage = sparePartUsageResponse.data.data;
        reset({
          sparePartId: sparePartUsage.sparePartId.toString(),
          printerId: sparePartUsage.printerId.toString(),
          installDate: new Date(sparePartUsage.installDate).toISOString().slice(0, 16),
          removalDate: sparePartUsage.removalDate ? new Date(sparePartUsage.removalDate).toISOString().slice(0, 16) : '',
          cost: sparePartUsage.cost.toString(),
          technician: sparePartUsage.technician || '',
          company: sparePartUsage.company || '',
          reason: sparePartUsage.reason || '',
          notes: sparePartUsage.notes || '',
          pagesPrinted: sparePartUsage.pagesPrinted?.toString() || '',
          status: sparePartUsage.status || 'Installed'
        });
      } else if (sparePartUsageResponse.data) {
        const sparePartUsage = sparePartUsageResponse.data;
        reset({
          sparePartId: sparePartUsage.sparePartId.toString(),
          printerId: sparePartUsage.printerId.toString(),
          installDate: new Date(sparePartUsage.installDate).toISOString().slice(0, 16),
          removalDate: sparePartUsage.removalDate ? new Date(sparePartUsage.removalDate).toISOString().slice(0, 16) : '',
          cost: sparePartUsage.cost.toString(),
          technician: sparePartUsage.technician || '',
          company: sparePartUsage.company || '',
          reason: sparePartUsage.reason || '',
          notes: sparePartUsage.notes || '',
          pagesPrinted: sparePartUsage.pagesPrinted?.toString() || '',
          status: sparePartUsage.status || 'Installed'
        });
      }
    } catch (error) {
      console.error('Error fetching data:', error);
      toast.error('Veriler yüklenirken hata oluştu');
      navigate('/spare-part-usage');
    } finally {
      setLoadingData(false);
    }
  };

  const onSubmit = async (data) => {
    setIsLoading(true);

    try {
      const updateData = {
        installDate: new Date(data.installDate).toISOString(),
        removalDate: data.removalDate ? new Date(data.removalDate).toISOString() : null,
        cost: parseFloat(data.cost),
        technician: data.technician || null,
        company: data.company || null,
        reason: data.reason || null,
        notes: data.notes || null,
        pagesPrinted: data.pagesPrinted ? parseInt(data.pagesPrinted) : null,
        status: data.status
      };

      console.log('Update Data:', updateData);

      const response = await sparePartUsageApi.update(id, updateData);
      
      if (response.data?.success) {
        toast.success('Yedek parça kullanım kaydı başarıyla güncellendi');
        navigate('/spare-part-usage');
      } else {
        toast.error(response.data?.message || 'Yedek parça kullanım kaydı güncellenirken hata oluştu');
      }
    } catch (error) {
      console.error('Error updating spare part usage:', error);
      toast.error('Yedek parça kullanım kaydı güncellenirken hata oluştu');
    } finally {
      setIsLoading(false);
    }
  };

  const statusOptions = [
    { value: 'Installed', label: 'Kurulu' },
    { value: 'Removed', label: 'Kaldırıldı' },
    { value: 'Failed', label: 'Arızalı' },
    { value: 'UnderWarranty', label: 'Garanti Altında' }
  ];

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
            <h1 className="text-2xl font-bold text-gray-900">Yedek Parça Kullanımını Düzenle</h1>
            <p className="text-gray-600">Yedek parça kullanım kaydını güncelleyin</p>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="bg-white shadow rounded-lg">
        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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

            {/* Removal Date */}
            <div>
              <label htmlFor="removalDate" className="block text-sm font-medium text-gray-700 mb-2">
                Kaldırma Tarihi
              </label>
              <input
                id="removalDate"
                type="datetime-local"
                {...register('removalDate')}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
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

            {/* Status */}
            <div>
              <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-2">
                Durum <span className="text-red-500">*</span>
              </label>
              <select
                id="status"
                {...register('status', {
                  required: 'Durum gerekli'
                })}
                className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                  errors.status ? 'border-red-300' : ''
                }`}
              >
                {statusOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              {errors.status && (
                <p className="mt-1 text-sm text-red-600">{errors.status.message}</p>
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

            {/* Pages Printed */}
            <div>
              <label htmlFor="pagesPrinted" className="block text-sm font-medium text-gray-700 mb-2">
                Basılan Sayfa
              </label>
              <input
                id="pagesPrinted"
                type="number"
                {...register('pagesPrinted', {
                  min: { value: 0, message: 'Basılan sayfa 0\'dan küçük olamaz' }
                })}
                min="0"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="0"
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
                  Güncelleniyor...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4 mr-2" />
                  Güncelle
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditSparePartUsage; 