import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { ArrowLeft, Save, Package, Printer, Building } from 'lucide-react';
import { sparePartApi, printerModelApi, supplierApi } from '../services/api';
import toast from 'react-hot-toast';

const AddSparePart = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [loadingData, setLoadingData] = useState(true);
  const [printerModels, setPrinterModels] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const navigate = useNavigate();
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue
  } = useForm();

  const selectedPrinterModelId = watch('forPrinterModelId');
  const selectedSupplierId = watch('supplierId');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoadingData(true);
      const [printerModelsResponse, suppliersResponse] = await Promise.all([
        printerModelApi.getAll(),
        supplierApi.getAll()
      ]);

      if (printerModelsResponse.data?.success && printerModelsResponse.data?.data) {
        setPrinterModels(printerModelsResponse.data.data);
      } else if (Array.isArray(printerModelsResponse.data)) {
        setPrinterModels(printerModelsResponse.data);
      }

      if (suppliersResponse.data?.success && suppliersResponse.data?.data) {
        setSuppliers(suppliersResponse.data.data);
      } else if (Array.isArray(suppliersResponse.data)) {
        setSuppliers(suppliersResponse.data);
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
        name: data.name,
        brand: data.brand,
        model: data.model,
        partNumber: data.partNumber,
        forPrinterModelId: parseInt(data.forPrinterModelId),
        unitCost: parseFloat(data.unitCost),
        supplierId: parseInt(data.supplierId),
        type: data.type,
        expectedLifetime: parseInt(data.expectedLifetime),
        minStockLevel: parseInt(data.minStockLevel),
        currentStock: parseInt(data.currentStock),
        description: data.description || null,
        notes: data.notes || null
      };

      console.log('Create Data:', createData);

      const response = await sparePartApi.create(createData);
      
      if (response.data?.success) {
        toast.success('Yedek parça başarıyla oluşturuldu');
        navigate('/spare-parts');
      } else {
        toast.error(response.data?.message || 'Yedek parça oluşturulurken hata oluştu');
      }
    } catch (error) {
      console.error('Error creating spare part:', error);
      toast.error('Yedek parça oluşturulurken hata oluştu');
    } finally {
      setIsLoading(false);
    }
  };

  const sparePartTypes = [
    { value: 'Drum', label: 'Drum' },
    { value: 'Fuser', label: 'Fuser' },
    { value: 'TransferBelt', label: 'Transfer Belt' },
    { value: 'PickupRoller', label: 'Pickup Roller' },
    { value: 'SeparationPad', label: 'Separation Pad' },
    { value: 'PaperTray', label: 'Paper Tray' },
    { value: 'Display', label: 'Display' },
    { value: 'PowerSupply', label: 'Power Supply' },
    { value: 'MainBoard', label: 'Main Board' },
    { value: 'Other', label: 'Diğer' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigate('/spare-parts')}
            className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Geri
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Yeni Yedek Parça</h1>
            <p className="text-gray-600">Yedek parça bilgilerini girin</p>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="bg-white shadow rounded-lg">
        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Basic Information */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                Parça Adı <span className="text-red-500">*</span>
              </label>
              <input
                id="name"
                type="text"
                {...register('name', {
                  required: 'Parça adı gerekli'
                })}
                className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                  errors.name ? 'border-red-300' : ''
                }`}
                placeholder="Parça adı"
              />
              {errors.name && (
                <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="partNumber" className="block text-sm font-medium text-gray-700 mb-2">
                Parça Numarası <span className="text-red-500">*</span>
              </label>
              <input
                id="partNumber"
                type="text"
                {...register('partNumber', {
                  required: 'Parça numarası gerekli'
                })}
                className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                  errors.partNumber ? 'border-red-300' : ''
                }`}
                placeholder="Parça numarası"
              />
              {errors.partNumber && (
                <p className="mt-1 text-sm text-red-600">{errors.partNumber.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="brand" className="block text-sm font-medium text-gray-700 mb-2">
                Marka <span className="text-red-500">*</span>
              </label>
              <input
                id="brand"
                type="text"
                {...register('brand', {
                  required: 'Marka gerekli'
                })}
                className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                  errors.brand ? 'border-red-300' : ''
                }`}
                placeholder="Marka"
              />
              {errors.brand && (
                <p className="mt-1 text-sm text-red-600">{errors.brand.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="model" className="block text-sm font-medium text-gray-700 mb-2">
                Model <span className="text-red-500">*</span>
              </label>
              <input
                id="model"
                type="text"
                {...register('model', {
                  required: 'Model gerekli'
                })}
                className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                  errors.model ? 'border-red-300' : ''
                }`}
                placeholder="Model"
              />
              {errors.model && (
                <p className="mt-1 text-sm text-red-600">{errors.model.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-2">
                Parça Türü <span className="text-red-500">*</span>
              </label>
              <select
                id="type"
                {...register('type', {
                  required: 'Parça türü gerekli'
                })}
                className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                  errors.type ? 'border-red-300' : ''
                }`}
              >
                <option value="">Parça türü seçin</option>
                {sparePartTypes.map(type => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
              {errors.type && (
                <p className="mt-1 text-sm text-red-600">{errors.type.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="unitCost" className="block text-sm font-medium text-gray-700 mb-2">
                Birim Maliyet (TL) <span className="text-red-500">*</span>
              </label>
              <input
                id="unitCost"
                type="number"
                {...register('unitCost', {
                  required: 'Birim maliyet gerekli',
                  min: { value: 0, message: 'Maliyet 0\'dan küçük olamaz' }
                })}
                step="0.01"
                min="0"
                className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                  errors.unitCost ? 'border-red-300' : ''
                }`}
                placeholder="0.00"
              />
              {errors.unitCost && (
                <p className="mt-1 text-sm text-red-600">{errors.unitCost.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="forPrinterModelId" className="block text-sm font-medium text-gray-700 mb-2">
                Uyumlu Yazıcı Modeli <span className="text-red-500">*</span>
              </label>
              <select
                id="forPrinterModelId"
                {...register('forPrinterModelId', {
                  required: 'Yazıcı modeli gerekli'
                })}
                className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                  errors.forPrinterModelId ? 'border-red-300' : ''
                }`}
                disabled={loadingData}
              >
                <option value="">Yazıcı modeli seçin</option>
                {printerModels.map(model => (
                  <option key={model.id} value={model.id}>
                    {model.brand} {model.model}
                  </option>
                ))}
              </select>
              {errors.forPrinterModelId && (
                <p className="mt-1 text-sm text-red-600">{errors.forPrinterModelId.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="supplierId" className="block text-sm font-medium text-gray-700 mb-2">
                Tedarikçi <span className="text-red-500">*</span>
              </label>
              <select
                id="supplierId"
                {...register('supplierId', {
                  required: 'Tedarikçi gerekli'
                })}
                className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                  errors.supplierId ? 'border-red-300' : ''
                }`}
                disabled={loadingData}
              >
                <option value="">Tedarikçi seçin</option>
                {suppliers.map(supplier => (
                  <option key={supplier.id} value={supplier.id}>
                    {supplier.name}
                  </option>
                ))}
              </select>
              {errors.supplierId && (
                <p className="mt-1 text-sm text-red-600">{errors.supplierId.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="expectedLifetime" className="block text-sm font-medium text-gray-700 mb-2">
                Beklenen Ömür (Ay) <span className="text-red-500">*</span>
              </label>
              <input
                id="expectedLifetime"
                type="number"
                {...register('expectedLifetime', {
                  required: 'Beklenen ömür gerekli',
                  min: { value: 1, message: 'Beklenen ömür en az 1 ay olmalı' }
                })}
                min="1"
                className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                  errors.expectedLifetime ? 'border-red-300' : ''
                }`}
                placeholder="12"
              />
              {errors.expectedLifetime && (
                <p className="mt-1 text-sm text-red-600">{errors.expectedLifetime.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="minStockLevel" className="block text-sm font-medium text-gray-700 mb-2">
                Minimum Stok Seviyesi
              </label>
              <input
                id="minStockLevel"
                type="number"
                {...register('minStockLevel', {
                  min: { value: 0, message: 'Minimum stok seviyesi 0\'dan küçük olamaz' }
                })}
                min="0"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="0"
              />
            </div>

            <div>
              <label htmlFor="currentStock" className="block text-sm font-medium text-gray-700 mb-2">
                Mevcut Stok
              </label>
              <input
                id="currentStock"
                type="number"
                {...register('currentStock', {
                  min: { value: 0, message: 'Mevcut stok 0\'dan küçük olamaz' }
                })}
                min="0"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="0"
              />
            </div>
          </div>

          {/* Description and Notes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                Açıklama
              </label>
              <textarea
                id="description"
                {...register('description')}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Parça açıklaması..."
              />
            </div>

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
          </div>

          {/* Submit Button */}
          <div className="flex justify-end space-x-4">
            <button
              type="button"
              onClick={() => navigate('/spare-parts')}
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

export default AddSparePart; 