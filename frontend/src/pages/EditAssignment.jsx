import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { FileText, Save, ArrowLeft, Printer, Info } from 'lucide-react';
import toast from 'react-hot-toast';
import { assignmentApi, printerApi, userApi, departmentApi } from '../services/api';

const EditAssignment = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [loadingData, setLoadingData] = useState(true);
  const [assignment, setAssignment] = useState(null);
  const [printers, setPrinters] = useState([]);
  const [users, setUsers] = useState([]);
  const [departments, setDepartments] = useState([]);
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

  const assignmentType = watch('type');
  const selectedPrinterId = watch('printerId');

  useEffect(() => {
    fetchAssignment();
    fetchPrinters();
    fetchUsers();
    fetchDepartments();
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

  const fetchAssignment = async () => {
    try {
      setLoadingData(true);
      const response = await assignmentApi.getById(id);
      if (response.data.success) {
        const assignmentData = response.data.data;
        setAssignment(assignmentData);
        
        // Set form values
        reset({
          printerId: assignmentData.printerId?.toString(),
          userId: assignmentData.userId?.toString(),
          departmentId: assignmentData.departmentId?.toString(),

          startDate: assignmentData.startDate ? new Date(assignmentData.startDate).toISOString().split('T')[0] : '',
          type: assignmentData.type,
          assignedBy: assignmentData.assignedBy || '',
          reason: assignmentData.reason || '',
          notes: assignmentData.notes || ''
        });
      } else {
        toast.error('Atama detayları yüklenirken hata oluştu');
        navigate('/assignments');
      }
    } catch (error) {
      console.error('Error fetching assignment:', error);
      toast.error('Atama detayları yüklenirken hata oluştu');
      navigate('/assignments');
    } finally {
      setLoadingData(false);
    }
  };

  const fetchPrinters = async () => {
    try {
      setLoadingPrinters(true);
      // Önce mevcut atamayı al
      const assignmentResponse = await assignmentApi.getById(id);
      let currentPrinterId = null;
      
      if (assignmentResponse.data.success) {
        currentPrinterId = assignmentResponse.data.data.printerId;
      }
      
      // Atanmamış yazıcıları getir
      const response = await printerApi.getUnassigned();
      if (response.data.success) {
        let availablePrinters = response.data.data || [];
        
        // Eğer mevcut yazıcı varsa, onu da listeye ekle
        if (currentPrinterId) {
          const currentPrinterResponse = await printerApi.getById(currentPrinterId);
          if (currentPrinterResponse.data.success) {
            const currentPrinter = currentPrinterResponse.data.data;
            // Eğer mevcut yazıcı listede yoksa ekle
            if (!availablePrinters.find(p => p.id === currentPrinter.id)) {
              availablePrinters.push(currentPrinter);
            }
          }
        }
        
        setPrinters(availablePrinters);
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



  const fetchUsers = async () => {
    try {
      const response = await userApi.getAll();
      console.log('Users API response:', response);
      if (response.data && Array.isArray(response.data)) {
        setUsers(response.data || []);
      } else if (response.data && response.data.success) {
        setUsers(response.data.data || []);
      } else {
        console.log('No users found or API returned unexpected format');
        setUsers([]);
      }
    } catch (error) {
      console.error('Error fetching users:', error);
      console.error('Error response:', error.response?.data);
      setUsers([]);
    }
  };

  const fetchDepartments = async () => {
    try {
      const response = await departmentApi.getAll();
      console.log('Departments API response:', response);
      if (response.data && Array.isArray(response.data)) {
        setDepartments(response.data || []);
      } else if (response.data && response.data.success) {
        setDepartments(response.data.data || []);
      } else {
        console.log('No departments found or API returned unexpected format');
        setDepartments([]);
      }
    } catch (error) {
      console.error('Error fetching departments:', error);
      console.error('Error response:', error.response?.data);
      setDepartments([]);
    }
  };

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      console.log('Sending assignment update data:', data);
      
      const response = await assignmentApi.update(id, {
        printerId: parseInt(data.printerId),
        userId: data.userId ? parseInt(data.userId) : null,
        departmentId: data.departmentId ? parseInt(data.departmentId) : null,

        startDate: data.startDate,
        type: data.type,
        assignedBy: data.assignedBy,
        reason: data.reason || '',
        notes: data.notes || ''
      });

      console.log('API Response:', response.data);

      if (response.data.success) {
        toast.success('Atama başarıyla güncellendi!');
        navigate('/assignments');
      } else {
        toast.error(response.data.message || 'Atama güncellenirken bir hata oluştu');
      }
    } catch (error) {
      console.error('Error updating assignment:', error);
      console.error('Error response:', error.response?.data);
      
      if (error.response?.status === 401) {
        toast.error('Oturum süreniz dolmuş. Lütfen tekrar giriş yapın.');
        navigate('/login');
      } else if (error.response?.data?.message) {
        toast.error(error.response.data.message);
      } else {
        toast.error('Atama güncellenirken bir hata oluştu. Lütfen tekrar deneyin.');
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

  if (!assignment) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Atama bulunamadı</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigate('/assignments')}
            className="flex items-center text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Geri Dön
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Atama Düzenle</h1>
            <p className="mt-1 text-sm text-gray-500">
              Yazıcı atamasını düzenleyin
            </p>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Atama Bilgileri</h3>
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

            {/* Assignment Type */}
            <div>
              <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-1">
                Atama Tipi *
              </label>
              <select
                id="type"
                {...register('type', {
                  required: 'Atama tipi gerekli'
                })}
                className={`w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                  errors.type ? 'border-red-300' : 'border-gray-300'
                }`}
              >
                <option value="">Atama tipi seçin</option>
                <option value="User">Kullanıcı</option>
                <option value="Department">Departman</option>

                <option value="Temporary">Geçici</option>
              </select>
              {errors.type && (
                <p className="mt-1 text-sm text-red-600">{errors.type.message}</p>
              )}
            </div>

            {/* User Selection (conditional) */}
            {assignmentType === 'User' && (
              <div>
                <label htmlFor="userId" className="block text-sm font-medium text-gray-700 mb-1">
                  Kullanıcı Seçin
                </label>
                <select
                  id="userId"
                  {...register('userId')}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="">Kullanıcı seçin</option>
                  {users.map((user) => (
                    <option key={user.id} value={user.id}>
                      {user.firstName} {user.lastName} ({user.email})
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Department Selection (conditional) */}
            {assignmentType === 'Department' && (
              <div>
                <label htmlFor="departmentId" className="block text-sm font-medium text-gray-700 mb-1">
                  Departman Seçin
                </label>
                <select
                  id="departmentId"
                  {...register('departmentId')}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="">Departman seçin</option>
                  {departments.map((dept) => (
                    <option key={dept.id} value={dept.id}>
                      {dept.name}
                    </option>
                  ))}
                </select>
              </div>
            )}



            {/* Start Date */}
            <div>
              <label htmlFor="startDate" className="block text-sm font-medium text-gray-700 mb-1">
                Başlangıç Tarihi *
              </label>
              <input
                id="startDate"
                type="date"
                {...register('startDate', {
                  required: 'Başlangıç tarihi gerekli'
                })}
                className={`w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                  errors.startDate ? 'border-red-300' : 'border-gray-300'
                }`}
              />
              {errors.startDate && (
                <p className="mt-1 text-sm text-red-600">{errors.startDate.message}</p>
              )}
            </div>

            {/* Assigned By */}
            <div>
              <label htmlFor="assignedBy" className="block text-sm font-medium text-gray-700 mb-1">
                Atayan Kişi
              </label>
              <input
                id="assignedBy"
                type="text"
                {...register('assignedBy')}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="Atayan kişi adı"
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
                  <span className="font-medium text-gray-700">Satın Alma Tarihi:</span>
                  <p className="text-gray-900">{new Date(selectedPrinter.purchaseDate).toLocaleDateString('tr-TR')}</p>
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

          {/* Reason */}
          <div>
            <label htmlFor="reason" className="block text-sm font-medium text-gray-700 mb-1">
              Atama Nedeni
            </label>
            <input
              id="reason"
              type="text"
              {...register('reason')}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="Atama nedeni"
            />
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
              placeholder="Atama hakkında ek bilgiler..."
            />
          </div>

          {/* Submit Button */}
          <div className="flex justify-end space-x-4">
            <button
              type="button"
              onClick={() => navigate('/assignments')}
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
              Atamayı Güncelle
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditAssignment; 