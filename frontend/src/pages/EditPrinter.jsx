import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { Printer, Save, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';
import { printerApi, printerModelApi, departmentApi } from '../services/api';

const EditPrinter = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [printer, setPrinter] = useState(null);
  const [loading, setLoading] = useState(true);
  const [printerModels, setPrinterModels] = useState([]);
  const [loadingModels, setLoadingModels] = useState(true);
  const [departments, setDepartments] = useState([]);
  const [loadingDepartments, setLoadingDepartments] = useState(true);
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue
  } = useForm();

  useEffect(() => {
    fetchPrinter();
    fetchData();
  }, [id]);

  // Departmanlar yüklendikten sonra form değerlerini tekrar set et
  useEffect(() => {
    if (printer && departments.length > 0) {
      console.log('Setting form values after departments loaded:', {
        printer,
        departments: departments.length,
        departmentOrRoom: printer.departmentOrRoom || '',
        availableDepartments: departments.map(d => d.name)
      });
      
      // Departman eşleşmesini kontrol et
      const matchingDepartment = departments.find(d => d.name === printer.departmentOrRoom);
      const departmentValue = matchingDepartment ? matchingDepartment.name : printer.departmentOrRoom || '';
      
      setValue('printerModelId', printer.printerModelId?.toString() || '');
      setValue('serialNumber', printer.serialNumber);
      setValue('departmentOrRoom', departmentValue);
      setValue('quantity', printer.quantity);
      setValue('purchaseDate', printer.purchaseDate ? new Date(printer.purchaseDate).toISOString().split('T')[0] : '');
      setValue('purchasePrice', printer.purchasePrice);
      setValue('notes', printer.notes || '');
    }
  }, [printer, departments, setValue]);

  // Yazıcı modellerini ve departmanları yükle
  const fetchData = async () => {
    try {
      // Yazıcı modellerini yükle
      setLoadingModels(true);
      const modelsResponse = await printerModelApi.getAll();
      console.log('Printer models response:', modelsResponse);
      if (modelsResponse.data && modelsResponse.data.success && Array.isArray(modelsResponse.data.data)) {
        setPrinterModels(modelsResponse.data.data || []);
      } else {
        console.error('Invalid printer models response format:', modelsResponse);
        toast.error('Yazıcı modelleri yüklenirken hata oluştu');
      }

      // Departmanları yükle
      setLoadingDepartments(true);
      const departmentsResponse = await departmentApi.getAll();
      console.log('Departments response:', departmentsResponse);
      if (departmentsResponse.data && Array.isArray(departmentsResponse.data)) {
        setDepartments(departmentsResponse.data || []);
      } else {
        console.error('Invalid departments response format:', departmentsResponse);
        toast.error('Departmanlar yüklenirken hata oluştu');
      }
    } catch (error) {
      console.error('Error fetching data:', error);
      toast.error('Veriler yüklenirken hata oluştu');
    } finally {
      setLoadingModels(false);
      setLoadingDepartments(false);
    }
  };

  const fetchPrinter = async () => {
    try {
      setLoading(true);
      const response = await printerApi.getById(id);
      if (response.data.success) {
        const printerData = response.data.data;
        console.log('Printer data:', printerData);
        setPrinter(printerData);
        
        // Form alanlarını doldur
        setValue('printerModelId', printerData.printerModelId?.toString() || '');
        setValue('serialNumber', printerData.serialNumber);
        setValue('departmentOrRoom', printerData.departmentOrRoom || '');
        setValue('quantity', printerData.quantity);
        setValue('purchaseDate', printerData.purchaseDate ? new Date(printerData.purchaseDate).toISOString().split('T')[0] : '');
        setValue('purchasePrice', printerData.purchasePrice);
        setValue('notes', printerData.notes || '');
        
        console.log('Form values set:', {
          printerModelId: printerData.printerModelId?.toString() || '',
          serialNumber: printerData.serialNumber,
          departmentOrRoom: printerData.departmentOrRoom || '',
          quantity: printerData.quantity,
          purchaseDate: printerData.purchaseDate ? new Date(printerData.purchaseDate).toISOString().split('T')[0] : '',
          purchasePrice: printerData.purchasePrice,
          notes: printerData.notes || ''
        });
      } else {
        toast.error('Yazıcı bilgileri yüklenirken hata oluştu');
        navigate('/printers');
      }
    } catch (error) {
      console.error('Error fetching printer:', error);
      toast.error('Yazıcı bilgileri yüklenirken hata oluştu');
      navigate('/printers');
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      console.log('Sending updated printer data:', data);
      
      const requestData = {
        serialNumber: data.serialNumber,
        departmentOrRoom: data.departmentOrRoom,
        quantity: parseInt(data.quantity),
        purchaseDate: data.purchaseDate,
        purchasePrice: parseFloat(data.purchasePrice),
        printerModelId: data.printerModelId ? parseInt(data.printerModelId) : null,
        notes: data.notes || ''
      };
      
      console.log('Request data:', requestData);
      
      const response = await printerApi.update(id, requestData);

      console.log('API Response:', response.data);

      if (response.data.success) {
        toast.success('Yazıcı başarıyla güncellendi!');
        navigate('/printers');
      } else {
        toast.error(response.data.message || 'Yazıcı güncellenirken bir hata oluştu');
      }
    } catch (error) {
      console.error('Error updating printer:', error);
      console.error('Error response:', error.response?.data);
      console.error('Error status:', error.response?.status);
      console.error('Error details:', JSON.stringify(error.response?.data, null, 2));
      
      if (error.response?.status === 401) {
        toast.error('Oturum süreniz dolmuş. Lütfen tekrar giriş yapın.');
        navigate('/login');
      } else if (error.response?.data?.message) {
        toast.error(error.response.data.message);
      } else if (error.response?.data?.errors) {
        // Validation errors
        const errorMessages = Object.values(error.response.data.errors).flat().join(', ');
        toast.error(`Validation hatası: ${errorMessages}`);
      } else {
        toast.error('Yazıcı güncellenirken bir hata oluştu. Lütfen tekrar deneyin.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!printer) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Yazıcı bulunamadı</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigate('/printers')}
            className="flex items-center text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Geri Dön
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Yazıcı Düzenle</h1>
            <p className="mt-1 text-sm text-gray-500">
              Yazıcı bilgilerini güncelleyin
            </p>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Yazıcı Bilgileri</h3>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Printer Model */}
            <div>
              <label htmlFor="printerModelId" className="block text-sm font-medium text-gray-700 mb-1">
                Yazıcı Modeli *
              </label>
              <select
                id="printerModelId"
                {...register('printerModelId', {
                  required: 'Yazıcı modeli gerekli'
                })}
                className={`w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                  errors.printerModelId ? 'border-red-300' : 'border-gray-300'
                }`}
                disabled={loadingModels}
              >
                <option value="">
                  {loadingModels ? 'Yükleniyor...' : 'Yazıcı modeli seçiniz'}
                </option>
                {printerModels.map((model) => (
                  <option key={model.id} value={model.id}>
                    {model.brand} {model.model}
                  </option>
                ))}
              </select>
              {errors.printerModelId && (
                <p className="mt-1 text-sm text-red-600">{errors.printerModelId.message}</p>
              )}
            </div>

            {/* Serial Number */}
            <div>
              <label htmlFor="serialNumber" className="block text-sm font-medium text-gray-700 mb-1">
                Seri Numarası *
              </label>
              <input
                id="serialNumber"
                type="text"
                {...register('serialNumber', {
                  required: 'Seri numarası gerekli',
                  minLength: {
                    value: 5,
                    message: 'Seri numarası en az 5 karakter olmalıdır'
                  }
                })}
                className={`w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                  errors.serialNumber ? 'border-red-300' : 'border-gray-300'
                }`}
                placeholder="HP123456789"
              />
              {errors.serialNumber && (
                <p className="mt-1 text-sm text-red-600">{errors.serialNumber.message}</p>
              )}
            </div>

            {/* Department */}
            <div>
              <label htmlFor="departmentOrRoom" className="block text-sm font-medium text-gray-700 mb-1">
                Departman *
              </label>
              <select
                id="departmentOrRoom"
                {...register('departmentOrRoom', {
                  required: 'Departman gerekli'
                })}
                className={`w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                  errors.departmentOrRoom ? 'border-red-300' : 'border-gray-300'
                }`}
                disabled={loadingDepartments}
              >
                <option value="">
                  {loadingDepartments ? 'Yükleniyor...' : 'Departman seçiniz'}
                </option>
                {departments.map((department) => (
                  <option key={department.id} value={department.name}>
                    {department.name}
                  </option>
                ))}
              </select>
              {errors.departmentOrRoom && (
                <p className="mt-1 text-sm text-red-600">{errors.departmentOrRoom.message}</p>
              )}
            </div>

            {/* Quantity */}
            <div>
              <label htmlFor="quantity" className="block text-sm font-medium text-gray-700 mb-1">
                Adet *
              </label>
              <input
                id="quantity"
                type="number"
                min="1"
                {...register('quantity', {
                  required: 'Adet gerekli',
                  min: {
                    value: 1,
                    message: 'Adet en az 1 olmalıdır'
                  }
                })}
                className={`w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                  errors.quantity ? 'border-red-300' : 'border-gray-300'
                }`}
              />
              {errors.quantity && (
                <p className="mt-1 text-sm text-red-600">{errors.quantity.message}</p>
              )}
            </div>

            {/* Purchase Date */}
            <div>
              <label htmlFor="purchaseDate" className="block text-sm font-medium text-gray-700 mb-1">
                Satın Alma Tarihi *
              </label>
              <input
                id="purchaseDate"
                type="date"
                {...register('purchaseDate', {
                  required: 'Satın alma tarihi gerekli'
                })}
                className={`w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                  errors.purchaseDate ? 'border-red-300' : 'border-gray-300'
                }`}
              />
              {errors.purchaseDate && (
                <p className="mt-1 text-sm text-red-600">{errors.purchaseDate.message}</p>
              )}
            </div>

            {/* Purchase Price */}
            <div>
              <label htmlFor="purchasePrice" className="block text-sm font-medium text-gray-700 mb-1">
                Satın Alma Fiyatı (TL) *
              </label>
              <input
                id="purchasePrice"
                type="number"
                step="0.01"
                min="0"
                {...register('purchasePrice', {
                  required: 'Satın alma fiyatı gerekli',
                  min: {
                    value: 0,
                    message: 'Fiyat 0\'dan büyük olmalıdır'
                  }
                })}
                className={`w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                  errors.purchasePrice ? 'border-red-300' : 'border-gray-300'
                }`}
                placeholder="1500.00"
              />
              {errors.purchasePrice && (
                <p className="mt-1 text-sm text-red-600">{errors.purchasePrice.message}</p>
              )}
            </div>
          </div>

          {/* Notes */}
          <div>
            <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-1">
              Notlar
            </label>
            <textarea
              id="notes"
              rows="4"
              {...register('notes')}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="Yazıcı hakkında ek bilgiler..."
            />
          </div>

          {/* Submit Button */}
          <div className="flex justify-end space-x-4">
            <button
              type="button"
              onClick={() => navigate('/printers')}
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
              Güncelle
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditPrinter; 