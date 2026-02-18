import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { ArrowLeft, Save, Calculator, Printer, DollarSign, TrendingUp, FileText } from 'lucide-react';
import { costAnalysisApi, printerApi } from '../services/api';
import toast from 'react-hot-toast';

const AddCostAnalysis = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [loadingPrinters, setLoadingPrinters] = useState(true);
  const [printers, setPrinters] = useState([]);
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
      
      console.log('Printer API response:', response);
      
      if (response.data?.success && response.data?.data) {
        console.log('Printers from success.data:', response.data.data);
        setPrinters(response.data.data);
      } else if (Array.isArray(response.data)) {
        console.log('Printers from direct array:', response.data);
        setPrinters(response.data);
      } else {
        console.log('No printers found or API returned unexpected format');
        setPrinters([]);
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
      // Otomatik hesaplamalar
      const totalOperatingCost = parseFloat(data.totalTonerCost || 0) + 
                               parseFloat(data.totalSparePartCost || 0) + 
                               parseFloat(data.totalMaintenanceCost || 0) + 
                               parseFloat(data.totalRepairCost || 0);

      const costPerPage = data.totalPagesPrinted && data.totalPagesPrinted > 0 
        ? totalOperatingCost / parseInt(data.totalPagesPrinted) 
        : 0;

      const monthsInService = data.monthsInService || 1;
      const costPerMonth = totalOperatingCost / monthsInService;
      const costPerYear = costPerMonth * 12;

      // Verimlilik skoru hesaplama (basit bir algoritma)
      const efficiencyScore = Math.max(0, Math.min(100, 
        100 - (costPerPage * 1000) + (data.totalPagesPrinted / 1000) * 10
      ));

      const costAnalysisData = {
        printerId: parseInt(data.printerId),
        analysisDate: data.analysisDate ? new Date(data.analysisDate).toISOString() : new Date().toISOString(),
        totalPurchaseCost: parseFloat(data.totalPurchaseCost) || 0,
        totalTonerCost: parseFloat(data.totalTonerCost) || 0,
        totalSparePartCost: parseFloat(data.totalSparePartCost) || 0,
        totalMaintenanceCost: parseFloat(data.totalMaintenanceCost) || 0,
        totalRepairCost: parseFloat(data.totalRepairCost) || 0,
        totalOperatingCost: totalOperatingCost,
        totalPagesPrinted: parseInt(data.totalPagesPrinted) || 0,
        costPerPage: costPerPage,
        costPerMonth: costPerMonth,
        costPerYear: costPerYear,
        monthsInService: monthsInService,
        amortizationCost: parseFloat(data.totalPurchaseCost || 0) / Math.max(monthsInService, 1),
        efficiencyScore: efficiencyScore,
        analysisNotes: data.analysisNotes || null,
        recommendations: data.recommendations || null
      };

      console.log('PrinterId value:', data.printerId);
      console.log('Parsed PrinterId:', parseInt(data.printerId));

      console.log('Sending cost analysis data:', costAnalysisData);
      console.log('Data type:', typeof costAnalysisData);
      console.log('Data keys:', Object.keys(costAnalysisData));
      console.log('PrinterId type:', typeof costAnalysisData.printerId);
      console.log('AnalysisDate type:', typeof costAnalysisData.analysisDate);
      console.log('MonthsInService type:', typeof costAnalysisData.monthsInService);
      
      const response = await costAnalysisApi.create(costAnalysisData);
      
      console.log('API Response:', response);
      console.log('Response data:', response.data);
      console.log('Response status:', response.status);
      console.log('Response headers:', response.headers);
      
      if (response.status === 200 && response.data?.success) {
        toast.success(response.data.message || 'Maliyet analizi başarıyla oluşturuldu');
        navigate('/cost-analysis');
      } else {
        toast.error(response.data?.message || 'Maliyet analizi oluşturulurken hata oluştu');
      }
    } catch (error) {
      console.error('Error creating cost analysis:', error);
      console.error('Error response:', error.response);
      console.error('Error data:', error.response?.data);
      console.error('Validation errors:', error.response?.data?.errors);
      console.error('Validation errors details:', JSON.stringify(error.response?.data?.errors, null, 2));
      toast.error(`Maliyet analizi oluşturulurken hata oluştu: ${error.response?.data?.message || error.message}`);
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
            onClick={() => navigate('/cost-analysis')}
            className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Geri
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Yeni Maliyet Analizi</h1>
            <p className="text-gray-600">Yazıcı maliyetlerini analiz edin ve raporlayın</p>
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
                  <option key={`printer-${printer.id}`} value={printer.id}>
                    {printer.printerModelBrand && printer.printerModelModel ? `${printer.printerModelBrand} ${printer.printerModelModel}` : 'Bilinmeyen Model'} - {printer.serialNumber || 'Seri No Yok'} (ID: {printer.id})
                  </option>
                ))}
              </select>
              {errors.printerId && (
                <p className="mt-1 text-sm text-red-600">{errors.printerId.message}</p>
              )}
            </div>

            {/* Analysis Date */}
            <div>
              <label htmlFor="analysisDate" className="block text-sm font-medium text-gray-700 mb-2">
                Analiz Tarihi <span className="text-red-500">*</span>
              </label>
              <input
                id="analysisDate"
                type="date"
                {...register('analysisDate', {
                  required: 'Analiz tarihi gerekli'
                })}
                className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                  errors.analysisDate ? 'border-red-300' : ''
                }`}
              />
              {errors.analysisDate && (
                <p className="mt-1 text-sm text-red-600">{errors.analysisDate.message}</p>
              )}
            </div>

            {/* Total Purchase Cost */}
            <div>
              <label htmlFor="totalPurchaseCost" className="block text-sm font-medium text-gray-700 mb-2">
                Toplam Satın Alma Maliyeti (TL)
              </label>
              <input
                id="totalPurchaseCost"
                type="number"
                {...register('totalPurchaseCost', {
                  min: { value: 0, message: 'Maliyet 0\'dan küçük olamaz' }
                })}
                step="0.01"
                min="0"
                className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                  errors.totalPurchaseCost ? 'border-red-300' : ''
                }`}
                placeholder="0.00"
              />
              {errors.totalPurchaseCost && (
                <p className="mt-1 text-sm text-red-600">{errors.totalPurchaseCost.message}</p>
              )}
            </div>

            {/* Months in Service */}
            <div>
              <label htmlFor="monthsInService" className="block text-sm font-medium text-gray-700 mb-2">
                Hizmet Süresi (Ay)
              </label>
              <input
                id="monthsInService"
                type="number"
                {...register('monthsInService', {
                  min: { value: 1, message: 'Hizmet süresi en az 1 ay olmalı' }
                })}
                min="1"
                className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                  errors.monthsInService ? 'border-red-300' : ''
                }`}
                placeholder="1"
              />
              {errors.monthsInService && (
                <p className="mt-1 text-sm text-red-600">{errors.monthsInService.message}</p>
              )}
            </div>
          </div>

          {/* Cost Breakdown Section */}
          <div className="border-t pt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <DollarSign className="h-5 w-5 mr-2 text-green-600" />
              Maliyet Dağılımı
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Toner Cost */}
              <div>
                <label htmlFor="totalTonerCost" className="block text-sm font-medium text-gray-700 mb-2">
                  Toplam Toner Maliyeti (TL)
                </label>
                <input
                  id="totalTonerCost"
                  type="number"
                  {...register('totalTonerCost', {
                    min: { value: 0, message: 'Maliyet 0\'dan küçük olamaz' }
                  })}
                  step="0.01"
                  min="0"
                  className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                    errors.totalTonerCost ? 'border-red-300' : ''
                  }`}
                  placeholder="0.00"
                />
                {errors.totalTonerCost && (
                  <p className="mt-1 text-sm text-red-600">{errors.totalTonerCost.message}</p>
                )}
              </div>

              {/* Spare Parts Cost */}
              <div>
                <label htmlFor="totalSparePartCost" className="block text-sm font-medium text-gray-700 mb-2">
                  Toplam Yedek Parça Maliyeti (TL)
                </label>
                <input
                  id="totalSparePartCost"
                  type="number"
                  {...register('totalSparePartCost', {
                    min: { value: 0, message: 'Maliyet 0\'dan küçük olamaz' }
                  })}
                  step="0.01"
                  min="0"
                  className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                    errors.totalSparePartCost ? 'border-red-300' : ''
                  }`}
                  placeholder="0.00"
                />
                {errors.totalSparePartCost && (
                  <p className="mt-1 text-sm text-red-600">{errors.totalSparePartCost.message}</p>
                )}
              </div>

              {/* Maintenance Cost */}
              <div>
                <label htmlFor="totalMaintenanceCost" className="block text-sm font-medium text-gray-700 mb-2">
                  Toplam Bakım Maliyeti (TL)
                </label>
                <input
                  id="totalMaintenanceCost"
                  type="number"
                  {...register('totalMaintenanceCost', {
                    min: { value: 0, message: 'Maliyet 0\'dan küçük olamaz' }
                  })}
                  step="0.01"
                  min="0"
                  className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                    errors.totalMaintenanceCost ? 'border-red-300' : ''
                  }`}
                  placeholder="0.00"
                />
                {errors.totalMaintenanceCost && (
                  <p className="mt-1 text-sm text-red-600">{errors.totalMaintenanceCost.message}</p>
                )}
              </div>

              {/* Repair Cost */}
              <div>
                <label htmlFor="totalRepairCost" className="block text-sm font-medium text-gray-700 mb-2">
                  Toplam Onarım Maliyeti (TL)
                </label>
                <input
                  id="totalRepairCost"
                  type="number"
                  {...register('totalRepairCost', {
                    min: { value: 0, message: 'Maliyet 0\'dan küçük olamaz' }
                  })}
                  step="0.01"
                  min="0"
                  className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                    errors.totalRepairCost ? 'border-red-300' : ''
                  }`}
                  placeholder="0.00"
                />
                {errors.totalRepairCost && (
                  <p className="mt-1 text-sm text-red-600">{errors.totalRepairCost.message}</p>
                )}
              </div>
            </div>
          </div>

          {/* Usage Section */}
          <div className="border-t pt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <TrendingUp className="h-5 w-5 mr-2 text-blue-600" />
              Kullanım Bilgileri
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Total Pages Printed */}
              <div>
                <label htmlFor="totalPagesPrinted" className="block text-sm font-medium text-gray-700 mb-2">
                  Toplam Basılan Sayfa
                </label>
                <input
                  id="totalPagesPrinted"
                  type="number"
                  {...register('totalPagesPrinted', {
                    min: { value: 0, message: 'Sayfa sayısı 0\'dan küçük olamaz' }
                  })}
                  min="0"
                  className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                    errors.totalPagesPrinted ? 'border-red-300' : ''
                  }`}
                  placeholder="0"
                />
                {errors.totalPagesPrinted && (
                  <p className="mt-1 text-sm text-red-600">{errors.totalPagesPrinted.message}</p>
                )}
              </div>
            </div>
          </div>

          {/* Notes Section */}
          <div className="border-t pt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <FileText className="h-5 w-5 mr-2 text-purple-600" />
              Notlar ve Öneriler
            </h3>
            
            <div className="grid grid-cols-1 gap-6">
              {/* Analysis Notes */}
              <div>
                <label htmlFor="analysisNotes" className="block text-sm font-medium text-gray-700 mb-2">
                  Analiz Notları
                </label>
                <textarea
                  id="analysisNotes"
                  {...register('analysisNotes')}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Maliyet analizi hakkında notlar..."
                />
              </div>

              {/* Recommendations */}
              <div>
                <label htmlFor="recommendations" className="block text-sm font-medium text-gray-700 mb-2">
                  Öneriler
                </label>
                <textarea
                  id="recommendations"
                  {...register('recommendations')}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Maliyet optimizasyonu için öneriler..."
                />
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-end space-x-4 pt-6 border-t">
            <button
              type="button"
              onClick={() => navigate('/cost-analysis')}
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
                  Oluşturuluyor...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4 mr-2" />
                  Maliyet Analizi Oluştur
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddCostAnalysis; 