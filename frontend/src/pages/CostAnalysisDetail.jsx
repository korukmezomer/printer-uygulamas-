import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  Edit, 
  Trash2, 
  Printer, 
  DollarSign, 
  TrendingUp, 
  Calendar, 
  Building,
  FileText,
  BarChart3,
  Calculator
} from 'lucide-react';
import { costAnalysisApi } from '../services/api';
import toast from 'react-hot-toast';

const CostAnalysisDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [costAnalysis, setCostAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCostAnalysisDetail();
  }, [id]);

  const fetchCostAnalysisDetail = async () => {
    try {
      setLoading(true);
      const response = await costAnalysisApi.getById(id);
      
      if (response.data?.success && response.data?.data) {
        setCostAnalysis(response.data.data);
      } else if (response.data) {
        setCostAnalysis(response.data);
      } else {
        toast.error('Maliyet analizi bulunamadı');
        navigate('/cost-analysis');
      }
    } catch (error) {
      console.error('Error fetching cost analysis detail:', error);
      toast.error('Maliyet analizi detayları yüklenirken hata oluştu');
      navigate('/cost-analysis');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Bu maliyet analizini silmek istediğinizden emin misiniz?')) {
      return;
    }

    try {
      await costAnalysisApi.delete(id);
      toast.success('Maliyet analizi başarıyla silindi');
      navigate('/cost-analysis');
    } catch (error) {
      console.error('Error deleting cost analysis:', error);
      toast.error('Maliyet analizi silinirken hata oluştu');
    }
  };

  const getEfficiencyIcon = (score) => {
    if (score >= 80) return <TrendingUp className="h-6 w-6 text-green-500" />;
    if (score >= 60) return <TrendingUp className="h-6 w-6 text-yellow-500" />;
    return <TrendingUp className="h-6 w-6 text-red-500" />;
  };

  const getEfficiencyColor = (score) => {
    if (score >= 80) return 'bg-green-100 text-green-800';
    if (score >= 60) return 'bg-yellow-100 text-yellow-800';
    return 'bg-red-100 text-red-800';
  };

  const getEfficiencyText = (score) => {
    if (score >= 80) return 'Mükemmel';
    if (score >= 60) return 'İyi';
    if (score >= 40) return 'Orta';
    return 'Düşük';
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!costAnalysis) {
    return (
      <div className="text-center py-8">
        <h2 className="text-xl font-semibold text-gray-600">Maliyet analizi bulunamadı</h2>
      </div>
    );
  }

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
            <h1 className="text-2xl font-bold text-gray-900">Maliyet Analizi Detayları</h1>
            <p className="text-gray-600">Yazıcı maliyet analizi detayları</p>
          </div>
        </div>
        <div className="flex space-x-3">
          <Link
            to={`/edit-cost-analysis/${id}`}
            className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
          >
            <Edit className="h-4 w-4 mr-2" />
            Düzenle
          </Link>
          <button
            onClick={handleDelete}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700"
          >
            <Trash2 className="h-4 w-4 mr-2" />
            Sil
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Basic Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Printer Information */}
          <div className="bg-white shadow rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <Printer className="h-5 w-5 mr-2 text-blue-600" />
              Yazıcı Bilgileri
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-500">Yazıcı Modeli</label>
                <p className="mt-1 text-sm text-gray-900">{costAnalysis.printerModel || 'Bilinmeyen Model'}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-500">Departman</label>
                <p className="mt-1 text-sm text-gray-900">{costAnalysis.departmentName || 'Bilinmeyen Departman'}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-500">Analiz Tarihi</label>
                <p className="mt-1 text-sm text-gray-900 flex items-center">
                  <Calendar className="h-4 w-4 mr-1 text-gray-400" />
                  {new Date(costAnalysis.analysisDate).toLocaleDateString('tr-TR')}
                </p>
              </div>
            </div>
          </div>

          {/* Cost Breakdown */}
          <div className="bg-white shadow rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <DollarSign className="h-5 w-5 mr-2 text-green-600" />
              Maliyet Dağılımı
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Satın Alma Maliyeti</span>
                  <span className="text-sm font-medium text-gray-900">₺{costAnalysis.totalPurchaseCost.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Toner Maliyeti</span>
                  <span className="text-sm font-medium text-gray-900">₺{costAnalysis.totalTonerCost.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Yedek Parça Maliyeti</span>
                  <span className="text-sm font-medium text-gray-900">₺{costAnalysis.totalSparePartCost.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Bakım Maliyeti</span>
                  <span className="text-sm font-medium text-gray-900">₺{costAnalysis.totalMaintenanceCost.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Onarım Maliyeti</span>
                  <span className="text-sm font-medium text-gray-900">₺{costAnalysis.totalRepairCost.toFixed(2)}</span>
                </div>
                <div className="border-t pt-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-900">Toplam İşletme Maliyeti</span>
                    <span className="text-sm font-bold text-blue-600">₺{costAnalysis.totalOperatingCost.toFixed(2)}</span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Toplam Basılan Sayfa</span>
                  <span className="text-sm font-medium text-gray-900">{costAnalysis.totalPagesPrinted.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Sayfa Başına Maliyet</span>
                  <span className="text-sm font-medium text-gray-900">₺{costAnalysis.costPerPage.toFixed(4)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Aylık Maliyet</span>
                  <span className="text-sm font-medium text-gray-900">₺{costAnalysis.costPerMonth.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Yıllık Maliyet</span>
                  <span className="text-sm font-medium text-gray-900">₺{costAnalysis.costPerYear.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Hizmet Süresi</span>
                  <span className="text-sm font-medium text-gray-900">{costAnalysis.monthsInService} ay</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Amortisman Maliyeti</span>
                  <span className="text-sm font-medium text-gray-900">₺{costAnalysis.amortizationCost.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Notes and Recommendations */}
          {(costAnalysis.analysisNotes || costAnalysis.recommendations) && (
            <div className="bg-white shadow rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <FileText className="h-5 w-5 mr-2 text-purple-600" />
                Notlar ve Öneriler
              </h3>
              <div className="space-y-4">
                {costAnalysis.analysisNotes && (
                  <div>
                    <label className="block text-sm font-medium text-gray-500 mb-2">Analiz Notları</label>
                    <p className="text-sm text-gray-900 bg-gray-50 p-3 rounded-lg">
                      {costAnalysis.analysisNotes}
                    </p>
                  </div>
                )}
                {costAnalysis.recommendations && (
                  <div>
                    <label className="block text-sm font-medium text-gray-500 mb-2">Öneriler</label>
                    <p className="text-sm text-gray-900 bg-gray-50 p-3 rounded-lg">
                      {costAnalysis.recommendations}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Right Column - Efficiency and Stats */}
        <div className="space-y-6">
          {/* Efficiency Score */}
          <div className="bg-white shadow rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <BarChart3 className="h-5 w-5 mr-2 text-blue-600" />
              Verimlilik Analizi
            </h3>
            <div className="text-center">
              <div className="flex justify-center mb-4">
                {getEfficiencyIcon(costAnalysis.efficiencyScore)}
              </div>
              <div className={`inline-flex px-4 py-2 text-sm font-semibold rounded-full ${getEfficiencyColor(costAnalysis.efficiencyScore)} mb-2`}>
                {getEfficiencyText(costAnalysis.efficiencyScore)} ({costAnalysis.efficiencyScore.toFixed(1)}%)
              </div>
              <p className="text-sm text-gray-600">
                Bu yazıcının verimlilik skoru {costAnalysis.efficiencyScore.toFixed(1)}% olarak hesaplanmıştır.
              </p>
            </div>
          </div>

          {/* Cost Comparison */}
          <div className="bg-white shadow rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <Calculator className="h-5 w-5 mr-2 text-green-600" />
              Maliyet Karşılaştırması
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Model Ortalaması (Sayfa)</span>
                <span className="text-sm font-medium text-gray-900">₺{costAnalysis.modelAverageCostPerPage?.toFixed(4) || 'N/A'}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Model Ortalaması (Verimlilik)</span>
                <span className="text-sm font-medium text-gray-900">%{costAnalysis.modelAverageEfficiency?.toFixed(1) || 'N/A'}</span>
              </div>
              <div className="border-t pt-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-900">Bu Yazıcı (Sayfa)</span>
                  <span className="text-sm font-bold text-blue-600">₺{costAnalysis.costPerPage.toFixed(4)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white shadow rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Hızlı İşlemler</h3>
            <div className="space-y-3">
              <Link
                to={`/edit-cost-analysis/${id}`}
                className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
              >
                <Edit className="h-4 w-4 mr-2" />
                Düzenle
              </Link>
              <button
                onClick={handleDelete}
                className="w-full flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700"
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Sil
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CostAnalysisDetail; 