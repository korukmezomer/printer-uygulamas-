import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import api from '../services/api';
import { printerModelApi } from '../services/api';

const PrinterModelDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [printerModel, setPrinterModel] = useState(null);
  const [costAnalysis, setCostAnalysis] = useState(null);
  const [combinedAnalysis, setCombinedAnalysis] = useState(null);
  const [printers, setPrinters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    fetchPrinterModel();
    fetchCostAnalysis();
    fetchCombinedAnalysis();
    fetchRelatedPrinters();
  }, [id]);

  const fetchPrinterModel = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/printermodel/${id}`);
      if (response.data?.success && response.data?.data) {
        setPrinterModel(response.data.data);
      } else if (response.data) {
        setPrinterModel(response.data);
      } else {
        toast.error('Yazıcı modeli bulunamadı');
        navigate('/printer-models');
      }
    } catch (error) {
      console.error('Error fetching printer model:', error);
      toast.error('Yazıcı modeli yüklenirken hata oluştu');
      navigate('/printer-models');
    } finally {
      setLoading(false);
    }
  };

  const fetchCostAnalysis = async () => {
    try {
      const response = await printerModelApi.getCostAnalysis(id);
      if (response.data?.success && response.data?.data) {
        setCostAnalysis(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching cost analysis:', error);
      // Don't show error toast as this is optional data
    }
  };

  const fetchCombinedAnalysis = async () => {
    try {
      const response = await printerModelApi.getCombinedAnalysis(id);
      console.log('Combined Analysis Response:', response.data);
      if (response.data?.success && response.data?.data) {
        setCombinedAnalysis(response.data.data);
        console.log('Combined Analysis Data:', response.data.data);
      } else {
        console.log('No combined analysis data available');
      }
    } catch (error) {
      console.error('Error fetching combined analysis:', error);
      // Don't show error toast as this is optional data
    }
  };

  const fetchRelatedPrinters = async () => {
    try {
      const response = await api.get('/printer');
      if (response.data?.success && response.data?.data) {
        const modelPrinters = response.data.data.filter(
          printer => printer.printerModelId === parseInt(id)
        );
        setPrinters(modelPrinters);
      } else if (Array.isArray(response.data)) {
        const modelPrinters = response.data.filter(
          printer => printer.printerModelId === parseInt(id)
        );
        setPrinters(modelPrinters);
      }
    } catch (error) {
      console.error('Error fetching related printers:', error);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Bu yazıcı modelini silmek istediğinizden emin misiniz?')) {
      return;
    }

    try {
      await api.delete(`/printermodel/${id}`);
      toast.success('Yazıcı modeli başarıyla silindi');
      navigate('/printer-models');
    } catch (error) {
      console.error('Error deleting printer model:', error);
      toast.error('Yazıcı modeli silinirken hata oluştu');
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!printerModel) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Yazıcı Modeli Bulunamadı</h1>
          <Link
            to="/printer-models"
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            Yazıcı Modellerine Dön
          </Link>
        </div>
      </div>
    );
  }

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('tr-TR', {
      style: 'currency',
      currency: 'TRY'
    }).format(value);
  };

  const formatNumber = (value) => {
    return new Intl.NumberFormat('tr-TR').format(value);
  };

  // Use real cost data if available, otherwise fall back to model data
  const getTonerCost = () => {
    if (combinedAnalysis && combinedAnalysis.TotalTonerCost > 0) {
      return combinedAnalysis.AverageTonerCostPerPage;
    }
    return printerModel?.averageTonerCost || 0;
  };

  const getSparePartCost = () => {
    if (combinedAnalysis && combinedAnalysis.TotalSparePartCost > 0) {
      return combinedAnalysis.AverageSparePartCostPerPage;
    }
    return printerModel?.averageSparePartCost || 0;
  };

  const getMaintenanceCost = () => {
    if (combinedAnalysis && combinedAnalysis.TotalMaintenanceCost > 0) {
      return combinedAnalysis.AverageMaintenanceCostPerPage;
    }
    return printerModel?.averageMaintenanceCost || 0;
  };

  const getTotalCostPerPage = () => {
    if (combinedAnalysis && combinedAnalysis.TotalCostPerPage > 0) {
      return combinedAnalysis.TotalCostPerPage;
    }
    return (getTonerCost() + getSparePartCost() + getMaintenanceCost());
  };

  const getAveragePagesPerMonth = () => {
    if (combinedAnalysis && combinedAnalysis.AveragePagesPerMonth > 0) {
      return combinedAnalysis.AveragePagesPerMonth;
    }
    return printerModel?.averagePagesPerMonth || 0;
  };

  const getAverageLifetimePages = () => {
    if (combinedAnalysis && combinedAnalysis.AverageLifetimePages > 0) {
      return combinedAnalysis.AverageLifetimePages;
    }
    return printerModel?.averageLifetimePages || 0;
  };

  const getAverageFailureRate = () => {
    if (combinedAnalysis && combinedAnalysis.TotalFailures > 0) {
      return combinedAnalysis.AverageFailureRate;
    }
    return printerModel?.averageFailureRate || 0;
  };

  const getReliabilityScore = () => {
    if (combinedAnalysis && combinedAnalysis.ReliabilityScore > 0) {
      return combinedAnalysis.ReliabilityScore;
    }
    return printerModel?.reliabilityScore || (100 - getAverageFailureRate());
  };

  const getCostEfficiencyScore = () => {
    if (combinedAnalysis && combinedAnalysis.CostEfficiencyScore > 0) {
      return combinedAnalysis.CostEfficiencyScore;
    }
    return printerModel?.costEfficiencyScore || 100;
  };

  // Data source indicator
  const getDataSourceInfo = () => {
    if (combinedAnalysis && combinedAnalysis.TotalTonerCost > 0) {
      return {
        hasRealData: true,
        message: "Gerçek kullanım verilerinden hesaplanmış",
        lastUpdated: combinedAnalysis.LastUpdated
      };
    }
    return {
      hasRealData: false,
      message: "Model varsayılan değerleri",
      lastUpdated: null
    };
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-md mb-6">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                {printerModel.brand} {printerModel.model}
              </h1>
              <p className="text-gray-600 mt-1">{printerModel.description}</p>
            </div>
            <div className="flex space-x-3">
              <Link
                to={`/edit-printer-model/${id}`}
                className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
              >
                Düzenle
              </Link>
              <button
                onClick={handleDelete}
                className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
              >
                Sil
              </button>
              <Link
                to="/printer-models"
                className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors"
              >
                Geri Dön
              </Link>
            </div>
          </div>
        </div>

        {/* Status Badge */}
        <div className="px-6 py-3">
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
            printerModel.isActive 
              ? 'bg-green-100 text-green-800' 
              : 'bg-red-100 text-red-800'
          }`}>
            {printerModel.isActive ? 'Aktif' : 'Pasif'}
          </span>
        </div>
      </div>

      {/* Data Source Indicator */}
      {printerModel && (
        <div className="mb-6">
          {(() => {
            const dataInfo = getDataSourceInfo();
            return (
              <div className={`p-4 rounded-lg border ${
                dataInfo.hasRealData 
                  ? 'bg-green-50 border-green-200' 
                  : 'bg-yellow-50 border-yellow-200'
              }`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className={`w-3 h-3 rounded-full ${
                      dataInfo.hasRealData ? 'bg-green-500' : 'bg-yellow-500'
                    }`}></div>
                    <span className={`text-sm font-medium ${
                      dataInfo.hasRealData ? 'text-green-800' : 'text-yellow-800'
                    }`}>
                      {dataInfo.message}
                    </span>
                  </div>
                  {dataInfo.lastUpdated && (
                    <span className="text-xs text-gray-500">
                      Son güncelleme: {new Date(dataInfo.lastUpdated).toLocaleDateString('tr-TR')}
                    </span>
                  )}
                </div>
                {!dataInfo.hasRealData && (
                  <p className="text-xs text-yellow-700 mt-2">
                    Bu model için henüz gerçek kullanım verisi bulunmuyor. 
                    Toner kullanımı, yedek parça kullanımı veya bakım kayıtları eklendiğinde 
                    gerçek verilerden hesaplanan değerler gösterilecektir.
                  </p>
                )}
              </div>
            );
          })()}
        </div>
      )}

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow-md mb-6">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8 px-6">
            {[
              { id: 'overview', label: 'Genel Bakış' },
              { id: 'specifications', label: 'Teknik Özellikler' },
              { id: 'performance', label: 'Performans Metrikleri' },
              { id: 'cost-analysis', label: 'Detaylı Maliyet Analizi' },
              { id: 'printers', label: 'Bu Modeldeki Yazıcılar' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="text-lg font-semibold text-blue-900 mb-2">Temel Bilgiler</h3>
                <div className="space-y-2">
                  <div>
                    <span className="text-sm text-gray-600">Marka:</span>
                    <p className="font-medium">{printerModel.brand}</p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">Model:</span>
                    <p className="font-medium">{printerModel.model}</p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">Tür:</span>
                    <p className="font-medium">
                      {printerModel.isColor ? 'Renkli' : 'Siyah-Beyaz'}
                    </p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">Bağlantı:</span>
                    <p className="font-medium">
                      {printerModel.isNetwork ? 'Ağ' : 'Yerel'} • {printerModel.isWireless ? 'Kablosuz' : 'Kablolu'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-green-50 p-4 rounded-lg">
                <h3 className="text-lg font-semibold text-green-900 mb-2">Performans (Gerçek Veriler)</h3>
                <div className="space-y-2">
                  <div>
                    <span className="text-sm text-gray-600">Ortalama Ömür:</span>
                    <p className="font-medium">{formatNumber(getAverageLifetimePages())} sayfa</p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">Aylık Sayfa:</span>
                    <p className="font-medium">{formatNumber(getAveragePagesPerMonth())} sayfa</p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">Arıza Oranı:</span>
                    <p className="font-medium">%{getAverageFailureRate().toFixed(2)}</p>
                  </div>
                </div>
              </div>

              <div className="bg-yellow-50 p-4 rounded-lg">
                <h3 className="text-lg font-semibold text-yellow-900 mb-2">Maliyet (Gerçek Veriler)</h3>
                <div className="space-y-2">
                  <div>
                    <span className="text-sm text-gray-600">Toner Maliyeti:</span>
                    <p className="font-medium">{formatCurrency(getTonerCost())}</p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">Yedek Parça:</span>
                    <p className="font-medium">{formatCurrency(getSparePartCost())}</p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">Bakım Maliyeti:</span>
                    <p className="font-medium">{formatCurrency(getMaintenanceCost())}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Specifications Tab */}
          {activeTab === 'specifications' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Temel Özellikler</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Marka:</span>
                      <span className="font-medium">{printerModel.brand}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Model:</span>
                      <span className="font-medium">{printerModel.model}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Renkli:</span>
                      <span className="font-medium">{printerModel.isColor ? 'Evet' : 'Hayır'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Ağ Desteği:</span>
                      <span className="font-medium">{printerModel.isNetwork ? 'Evet' : 'Hayır'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Kablosuz:</span>
                      <span className="font-medium">{printerModel.isWireless ? 'Evet' : 'Hayır'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Durum:</span>
                      <span className="font-medium">{printerModel.isActive ? 'Aktif' : 'Pasif'}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Performans Özellikleri (Gerçek Veriler)</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Ortalama Ömür:</span>
                      <span className="font-medium">{formatNumber(getAverageLifetimePages())} sayfa</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Aylık Sayfa:</span>
                      <span className="font-medium">{formatNumber(getAveragePagesPerMonth())} sayfa</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Arıza Oranı:</span>
                      <span className="font-medium">%{getAverageFailureRate().toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Güvenilirlik Skoru:</span>
                      <span className="font-medium">%{getReliabilityScore().toFixed(1)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Maliyet Verimliliği:</span>
                      <span className="font-medium">%{getCostEfficiencyScore().toFixed(1)}</span>
                    </div>
                  </div>
                </div>
              </div>

              {printerModel.technicalSpecs && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Teknik Özellikler</h3>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <pre className="whitespace-pre-wrap text-sm text-gray-700">{printerModel.technicalSpecs}</pre>
                  </div>
                </div>
              )}

              {printerModel.description && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Açıklama</h3>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-gray-700">{printerModel.description}</p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Performance Tab */}
          {activeTab === 'performance' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-blue-50 p-4 rounded-lg text-center">
                  <h4 className="text-sm font-medium text-blue-900 mb-2">Toplam Yazıcı</h4>
                  <p className="text-2xl font-bold text-blue-600">{printerModel.printerCount || 0}</p>
                  <p className="text-xs text-blue-700 mt-1">Bu modeldeki aktif yazıcılar</p>
                </div>
                <div className="bg-green-50 p-4 rounded-lg text-center">
                  <h4 className="text-sm font-medium text-green-900 mb-2">Sayfa Başına Maliyet</h4>
                  <p className="text-2xl font-bold text-green-600">{formatCurrency(getTotalCostPerPage())}</p>
                  <p className="text-xs text-green-700 mt-1">Gerçek kullanım verilerinden</p>
                </div>
                <div className="bg-yellow-50 p-4 rounded-lg text-center">
                  <h4 className="text-sm font-medium text-yellow-900 mb-2">Güvenilirlik Skoru</h4>
                  <p className="text-2xl font-bold text-yellow-600">%{getReliabilityScore().toFixed(1)}</p>
                  <p className="text-xs text-yellow-700 mt-1">Arıza oranına göre hesaplanır</p>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg text-center">
                  <h4 className="text-sm font-medium text-purple-900 mb-2">Maliyet Verimliliği</h4>
                  <p className="text-2xl font-bold text-purple-600">%{getCostEfficiencyScore().toFixed(1)}</p>
                  <p className="text-xs text-purple-700 mt-1">Düşük maliyet = Yüksek skor</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Maliyet Analizi (Gerçek Veriler)</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Toner Maliyeti (Sayfa Başına):</span>
                      <span className="font-medium">{formatCurrency(getTonerCost())}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Yedek Parça Maliyeti (Sayfa Başına):</span>
                      <span className="font-medium">{formatCurrency(getSparePartCost())}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Bakım Maliyeti (Sayfa Başına):</span>
                      <span className="font-medium">{formatCurrency(getMaintenanceCost())}</span>
                    </div>
                    <hr className="my-3" />
                    <div className="flex justify-between font-semibold">
                      <span>Toplam Maliyet (Sayfa Başına):</span>
                      <span>{formatCurrency(getTotalCostPerPage())}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Performans Metrikleri (Gerçek Veriler)</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Ortalama Ömür (Sayfa):</span>
                      <span className="font-medium">{formatNumber(getAverageLifetimePages())} sayfa</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Aylık Ortalama Sayfa:</span>
                      <span className="font-medium">{formatNumber(getAveragePagesPerMonth())} sayfa</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Arıza Oranı (Aylık):</span>
                      <span className="font-medium">%{getAverageFailureRate().toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Detaylı Analiz */}
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Detaylı Performans Analizi</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-2">
                      {formatNumber(getAverageLifetimePages())}
                    </div>
                    <div className="text-sm text-gray-600">Ortalama Ömür (Sayfa)</div>
                    <div className="text-xs text-gray-500 mt-1">
                      Bu modeldeki yazıcıların ortalama ömrü
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600 mb-2">
                      {formatNumber(getAveragePagesPerMonth())}
                    </div>
                    <div className="text-sm text-gray-600">Aylık Ortalama Sayfa</div>
                    <div className="text-xs text-gray-500 mt-1">
                      Son 12 aydaki aylık ortalama kullanım
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-red-600 mb-2">
                      %{getAverageFailureRate().toFixed(1)}
                    </div>
                    <div className="text-sm text-gray-600">Aylık Arıza Oranı</div>
                    <div className="text-xs text-gray-500 mt-1">
                      Yazıcı ayı başına düşen arıza sayısı
                    </div>
                  </div>
                </div>
              </div>

              {/* Maliyet Karşılaştırması */}
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Maliyet Dağılımı</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Toner Maliyeti</span>
                      <span>{formatCurrency(getTonerCost())}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full" 
                        style={{ width: `${(getTonerCost() / (getTotalCostPerPage() || 1)) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Yedek Parça Maliyeti</span>
                      <span>{formatCurrency(getSparePartCost())}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-green-600 h-2 rounded-full" 
                        style={{ width: `${(getSparePartCost() / (getTotalCostPerPage() || 1)) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Bakım Maliyeti</span>
                      <span>{formatCurrency(getMaintenanceCost())}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-yellow-600 h-2 rounded-full" 
                        style={{ width: `${(getMaintenanceCost() / (getTotalCostPerPage() || 1)) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Cost Analysis Tab */}
          {activeTab === 'cost-analysis' && combinedAnalysis && (
            <div className="space-y-6">
              {/* Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-blue-50 p-4 rounded-lg text-center">
                  <h4 className="text-sm font-medium text-blue-900 mb-2">Toplam Toner Maliyeti</h4>
                  <p className="text-2xl font-bold text-blue-600">{formatCurrency(combinedAnalysis.TotalTonerCost)}</p>
                  <p className="text-xs text-blue-700 mt-1">{combinedAnalysis.TonerUsageCount} kullanım</p>
                </div>
                <div className="bg-green-50 p-4 rounded-lg text-center">
                  <h4 className="text-sm font-medium text-green-900 mb-2">Toplam Yedek Parça</h4>
                  <p className="text-2xl font-bold text-green-600">{formatCurrency(combinedAnalysis.TotalSparePartCost)}</p>
                  <p className="text-xs text-green-700 mt-1">{combinedAnalysis.SparePartUsageCount} kullanım</p>
                </div>
                <div className="bg-yellow-50 p-4 rounded-lg text-center">
                  <h4 className="text-sm font-medium text-yellow-900 mb-2">Toplam Bakım</h4>
                  <p className="text-2xl font-bold text-yellow-600">{formatCurrency(combinedAnalysis.TotalMaintenanceCost)}</p>
                  <p className="text-xs text-yellow-700 mt-1">{combinedAnalysis.MaintenanceCount} bakım</p>
                </div>
                <div className="bg-red-50 p-4 rounded-lg text-center">
                  <h4 className="text-sm font-medium text-red-900 mb-2">Toplam Arıza</h4>
                  <p className="text-2xl font-bold text-red-600">{combinedAnalysis.TotalFailures}</p>
                  <p className="text-xs text-red-700 mt-1">arıza sayısı</p>
                </div>
              </div>

              {/* Detailed Cost Breakdown */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Detaylı Maliyet Dağılımı</h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Toner Maliyeti</span>
                        <span>{formatCurrency(combinedAnalysis.AverageTonerCostPerPage)} / sayfa</span>
                      </div>
                      <div className="text-xs text-gray-500 mb-2">
                        Toplam: {formatCurrency(combinedAnalysis.TotalTonerCost)} ({formatNumber(combinedAnalysis.TotalTonerPages)} sayfa)
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full" 
                          style={{ width: `${(combinedAnalysis.AverageTonerCostPerPage / (combinedAnalysis.TotalCostPerPage || 1)) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Yedek Parça Maliyeti</span>
                        <span>{formatCurrency(combinedAnalysis.AverageSparePartCostPerPage)} / sayfa</span>
                      </div>
                      <div className="text-xs text-gray-500 mb-2">
                        Toplam: {formatCurrency(combinedAnalysis.TotalSparePartCost)} ({formatNumber(combinedAnalysis.TotalSparePartPages)} sayfa)
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-green-600 h-2 rounded-full" 
                          style={{ width: `${(combinedAnalysis.AverageSparePartCostPerPage / (combinedAnalysis.TotalCostPerPage || 1)) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Bakım Maliyeti</span>
                        <span>{formatCurrency(combinedAnalysis.AverageMaintenanceCostPerPage)} / sayfa</span>
                      </div>
                      <div className="text-xs text-gray-500 mb-2">
                        Toplam: {formatCurrency(combinedAnalysis.TotalMaintenanceCost)} ({formatNumber(combinedAnalysis.TotalMaintenancePages)} sayfa)
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-yellow-600 h-2 rounded-full" 
                          style={{ width: `${(combinedAnalysis.AverageMaintenanceCostPerPage / (combinedAnalysis.TotalCostPerPage || 1)) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                    <hr className="my-4" />
                    <div className="flex justify-between font-semibold">
                      <span>Toplam Maliyet / Sayfa:</span>
                      <span>{formatCurrency(combinedAnalysis.TotalCostPerPage)}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Performans Skorları</h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Güvenilirlik Skoru</span>
                        <span>%{combinedAnalysis.ReliabilityScore.toFixed(1)}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-green-600 h-2 rounded-full" 
                          style={{ width: `${combinedAnalysis.ReliabilityScore}%` }}
                        ></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Maliyet Verimliliği</span>
                        <span>%{combinedAnalysis.CostEfficiencyScore.toFixed(1)}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full" 
                          style={{ width: `${combinedAnalysis.CostEfficiencyScore}%` }}
                        ></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Arıza Oranı</span>
                        <span>%{combinedAnalysis.AverageFailureRate.toFixed(2)}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-red-600 h-2 rounded-full" 
                          style={{ width: `${Math.min(combinedAnalysis.AverageFailureRate, 100)}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Monthly Cost Chart */}
              {combinedAnalysis.MonthlyCosts && combinedAnalysis.MonthlyCosts.length > 0 && (
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Aylık Maliyet Dağılımı (Son 12 Ay)</h3>
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ay</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Toner</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Yedek Parça</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Bakım</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Toplam</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Sayfa</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Maliyet/Sayfa</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {combinedAnalysis.MonthlyCosts.map((month, index) => (
                          <tr key={index} className="hover:bg-gray-50">
                            <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">
                              {month.Month}
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                              {formatCurrency(month.TonerCost)}
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                              {formatCurrency(month.SparePartCost)}
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                              {formatCurrency(month.MaintenanceCost)}
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap text-sm font-semibold text-gray-900">
                              {formatCurrency(month.TotalCost)}
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                              {formatNumber(month.PagesPrinted)}
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                              {formatCurrency(month.CostPerPage)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Printers Tab */}
          {activeTab === 'printers' && (
            <div>
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  Bu Modeldeki Yazıcılar ({printers.length})
                </h3>
                <Link
                  to="/add-printer"
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                >
                  Yazıcı Ekle
                </Link>
              </div>

              {printers.length > 0 ? (
                <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Seri No
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Konum
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Durum
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          İşlemler
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {printers.map((printer) => (
                        <tr key={printer.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-medium text-gray-900">
                              {printer.serialNumber}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">
                              {printer.locationName || 'Belirtilmemiş'}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              printer.isActive 
                                ? 'bg-green-100 text-green-800' 
                                : 'bg-red-100 text-red-800'
                            }`}>
                              {printer.isActive ? 'Aktif' : 'Pasif'}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <Link
                              to={`/printer/${printer.id}`}
                              className="text-blue-600 hover:text-blue-900 mr-3"
                            >
                              Görüntüle
                            </Link>
                            <Link
                              to={`/edit-printer/${printer.id}`}
                              className="text-green-600 hover:text-green-900"
                            >
                              Düzenle
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-8 bg-gray-50 rounded-lg">
                  <p className="text-gray-500 mb-4">Bu modelde henüz yazıcı bulunmuyor.</p>
                  <Link
                    to="/add-printer"
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                  >
                    İlk Yazıcıyı Ekle
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PrinterModelDetail; 