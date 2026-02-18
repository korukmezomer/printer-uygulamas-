import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Plus, 
  Search, 
  Filter, 
  Eye, 
  Edit, 
  Trash2, 
  Calculator,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Calendar,
  Printer,
  BarChart3,
  RefreshCw,
  Database
} from 'lucide-react';
import { costAnalysisApi } from '../services/api';
import toast from 'react-hot-toast';

const CostAnalysis = () => {
  const [costAnalyses, setCostAnalyses] = useState([]);
  const [realTimeAnalyses, setRealTimeAnalyses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [efficiencyFilter, setEfficiencyFilter] = useState('all');
  const [periodFilter, setPeriodFilter] = useState('all');
  const [dataMode, setDataMode] = useState('real-time'); // 'manual' or 'real-time'

  useEffect(() => {
    if (dataMode === 'real-time') {
      fetchRealTimeCostAnalyses();
    } else {
      fetchCostAnalyses();
    }
  }, [dataMode]);

  const fetchCostAnalyses = async () => {
    try {
      setLoading(true);
      const response = await costAnalysisApi.getAll();
      
      if (response.data?.success && response.data?.data) {
        setCostAnalyses(response.data.data);
      } else if (Array.isArray(response.data)) {
        setCostAnalyses(response.data);
      } else {
        console.log('No cost analyses found or API returned unexpected format');
        setCostAnalyses([]);
      }
    } catch (error) {
      console.error('Error fetching cost analyses:', error);
      toast.error('Maliyet analizleri yüklenirken hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  const fetchRealTimeCostAnalyses = async () => {
    try {
      setLoading(true);
      const response = await costAnalysisApi.getRealTime(); // Assuming a new endpoint for real-time data
      if (response.data?.success && response.data?.data) {
        setRealTimeAnalyses(response.data.data);
      } else if (Array.isArray(response.data)) {
        setRealTimeAnalyses(response.data);
      } else {
        console.log('No real-time cost analyses found or API returned unexpected format');
        setRealTimeAnalyses([]);
      }
    } catch (error) {
      console.error('Error fetching real-time cost analyses:', error);
      toast.error('Gerçek zamanlı maliyet analizleri yüklenirken hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Bu maliyet analizini silmek istediğinizden emin misiniz?')) {
      try {
        await costAnalysisApi.delete(id);
        toast.success('Maliyet analizi başarıyla silindi');
        fetchCostAnalyses(); // Re-fetch for manual data
        fetchRealTimeCostAnalyses(); // Re-fetch for real-time data
      } catch (error) {
        console.error('Error deleting cost analysis:', error);
        toast.error('Maliyet analizi silinirken hata oluştu');
      }
    }
  };

  const getEfficiencyIcon = (score) => {
    if (score >= 80) return <TrendingUp className="h-5 w-5 text-green-500" />;
    if (score >= 60) return <TrendingUp className="h-5 w-5 text-yellow-500" />;
    return <TrendingDown className="h-5 w-5 text-red-500" />;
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

  const getPeriodText = (monthsInService) => {
    if (monthsInService <= 3) return 'Kısa Dönem';
    if (monthsInService <= 12) return 'Orta Dönem';
    return 'Uzun Dönem';
  };

  const getPeriodColor = (monthsInService) => {
    if (monthsInService <= 3) return 'bg-blue-100 text-blue-800';
    if (monthsInService <= 12) return 'bg-purple-100 text-purple-800';
    return 'bg-orange-100 text-orange-800';
  };

  const filteredCostAnalyses = costAnalyses.filter(analysis => {
    const matchesSearch = analysis.printerModel?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         analysis.departmentName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         analysis.printerId?.toString().includes(searchTerm);
    
    const matchesEfficiency = efficiencyFilter === 'all' || 
      (efficiencyFilter === 'high' && analysis.efficiencyScore >= 80) ||
      (efficiencyFilter === 'medium' && analysis.efficiencyScore >= 60 && analysis.efficiencyScore < 80) ||
      (efficiencyFilter === 'low' && analysis.efficiencyScore < 60);
    
    const matchesPeriod = periodFilter === 'all' || 
      (periodFilter === 'short' && analysis.monthsInService <= 3) ||
      (periodFilter === 'medium' && analysis.monthsInService > 3 && analysis.monthsInService <= 12) ||
      (periodFilter === 'long' && analysis.monthsInService > 12);
    
    return matchesSearch && matchesEfficiency && matchesPeriod;
  });

  const filteredRealTimeAnalyses = realTimeAnalyses.filter(analysis => {
    const matchesSearch = analysis.printerModel?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         analysis.departmentName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         analysis.printerId?.toString().includes(searchTerm);
    
    const matchesEfficiency = efficiencyFilter === 'all' || 
      (efficiencyFilter === 'high' && analysis.efficiencyScore >= 80) ||
      (efficiencyFilter === 'medium' && analysis.efficiencyScore >= 60 && analysis.efficiencyScore < 80) ||
      (efficiencyFilter === 'low' && analysis.efficiencyScore < 60);
    
    const matchesPeriod = periodFilter === 'all' || 
      (periodFilter === 'short' && analysis.monthsInService <= 3) ||
      (periodFilter === 'medium' && analysis.monthsInService > 3 && analysis.monthsInService <= 12) ||
      (periodFilter === 'long' && analysis.monthsInService > 12);
    
    return matchesSearch && matchesEfficiency && matchesPeriod;
  });

  const calculateStats = () => {
    const analyses = dataMode === 'real-time' ? realTimeAnalyses : costAnalyses;
    if (analyses.length === 0) return { avgCostPerPage: 0, avgEfficiency: 0, totalCost: 0 };
    
    const totalCost = analyses.reduce((sum, analysis) => sum + analysis.totalOperatingCost, 0);
    const avgCostPerPage = analyses.reduce((sum, analysis) => sum + analysis.costPerPage, 0) / analyses.length;
    const avgEfficiency = analyses.reduce((sum, analysis) => sum + analysis.efficiencyScore, 0) / analyses.length;
    
    return { avgCostPerPage, avgEfficiency, totalCost };
  };

  const stats = calculateStats();

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Maliyet Analizi</h1>
          <p className="text-gray-600">Yazıcı maliyetlerini analiz edin ve raporlayın</p>
        </div>
        <Link
          to="/add-cost-analysis"
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700"
        >
          <Plus className="h-5 w-5 mr-2" />
          Yeni Analiz
        </Link>
      </div>

      {/* Data Mode Toggle */}
      <div className="flex justify-center items-center space-x-4 mb-4">
        <button
          onClick={() => setDataMode('manual')}
          className={`inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${
            dataMode === 'manual'
              ? 'bg-blue-600 text-white hover:bg-blue-700'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          <Database className="h-5 w-5 mr-2" />
          Manuel Veri
        </button>
        <button
          onClick={() => setDataMode('real-time')}
          className={`inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${
            dataMode === 'real-time'
              ? 'bg-blue-600 text-white hover:bg-blue-700'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          <RefreshCw className="h-5 w-5 mr-2" />
          Gerçek Zamanlı
        </button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <DollarSign className="h-8 w-8 text-green-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">Ortalama Sayfa Maliyeti</dt>
                <dd className="text-lg font-medium text-gray-900">
                  ₺{stats.avgCostPerPage.toFixed(4)}
                </dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <BarChart3 className="h-8 w-8 text-blue-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">Ortalama Verimlilik</dt>
                <dd className="text-lg font-medium text-gray-900">
                  %{stats.avgEfficiency.toFixed(1)}
                </dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Calculator className="h-8 w-8 text-purple-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">Toplam İşletme Maliyeti</dt>
                <dd className="text-lg font-medium text-gray-900">
                  ₺{stats.totalCost.toFixed(2)}
                </dd>
              </dl>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-6 rounded-lg shadow">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Arama</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Yazıcı modeli, atanan departman, konum..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg w-full focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Verimlilik</label>
            <select
              value={efficiencyFilter}
              onChange={(e) => setEfficiencyFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">Tümü</option>
              <option value="high">Yüksek (80%+)</option>
              <option value="medium">Orta (60-79%)</option>
              <option value="low">Düşük (&lt;60%)</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Dönem</label>
            <select
              value={periodFilter}
              onChange={(e) => setPeriodFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">Tümü</option>
              <option value="short">Kısa Dönem (≤3 ay)</option>
              <option value="medium">Orta Dönem (3-12 ay)</option>
              <option value="long">Uzun Dönem (&gt;12 ay)</option>
            </select>
          </div>
          
          <div className="flex items-end">
            <button
              onClick={() => {
                setSearchTerm('');
                setEfficiencyFilter('all');
                setPeriodFilter('all');
              }}
              className="w-full px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded-lg hover:bg-gray-200"
            >
              <Filter className="h-4 w-4 inline mr-2" />
              Filtreleri Temizle
            </button>
          </div>
        </div>
      </div>

      {/* Cost Analysis List */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-6 py-5 border-b border-gray-200">
          <h3 className="text-lg leading-6 font-medium text-gray-900">
            {dataMode === 'real-time' ? 'Gerçek Zamanlı Maliyet Analizleri' : 'Maliyet Analizleri'} ({dataMode === 'real-time' ? filteredRealTimeAnalyses.length : filteredCostAnalyses.length})
          </h3>
        </div>
        
        <div className="overflow-hidden">
          {dataMode === 'real-time' ? (
            filteredRealTimeAnalyses.length === 0 ? (
              <div className="text-center py-12">
                <RefreshCw className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-2 text-sm font-medium text-gray-900">Gerçek zamanlı maliyet analizi bulunamadı</h3>
                <p className="mt-1 text-sm text-gray-500">
                  {searchTerm || efficiencyFilter !== 'all' || periodFilter !== 'all'
                    ? 'Filtreleri değiştirmeyi deneyin.' 
                    : 'Henüz gerçek zamanlı maliyet analizi kaydı bulunmuyor.'}
                </p>
                <div className="mt-6">
                  <Link
                    to="/add-cost-analysis"
                    className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    İlk Analizi Oluştur
                  </Link>
                </div>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Yazıcı Bilgileri
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Maliyet Bilgileri
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Verimlilik
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Dönem
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Analiz Tarihi
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        İşlemler
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredRealTimeAnalyses.map((analysis) => (
                      <tr key={analysis.printerId} className="hover:bg-gray-50">
                        <td className="px-6 py-4">
                          <div className="flex items-center">
                            <div className="flex-shrink-0 h-10 w-10">
                              <Printer className="h-10 w-10 text-gray-400" />
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-medium text-gray-900">
                                {analysis.printerModel || 'Bilinmeyen Model'}
                              </div>
                              <div className="text-sm text-gray-500">
                                <span className="font-medium">Departman:</span> {analysis.departmentOrRoom || 'Bilinmeyen Departman'}
                              </div>
                            </div>
                          </div>
                        </td>
                        
                        <td className="px-6 py-4">
                          <div className="space-y-1">
                            <div className="flex items-center text-sm">
                              <DollarSign className="h-4 w-4 text-green-500 mr-1" />
                              <span className="text-gray-900">Sayfa: ₺{analysis.costPerPage.toFixed(4)}</span>
                            </div>
                            <div className="flex items-center text-sm">
                              <DollarSign className="h-4 w-4 text-blue-500 mr-1" />
                              <span className="text-gray-900">Toplam: ₺{analysis.totalOperatingCost.toFixed(2)}</span>
                            </div>
                            <div className="text-xs text-gray-500">
                              {analysis.totalPagesPrinted.toLocaleString()} sayfa
                            </div>
                          </div>
                        </td>
                        
                        <td className="px-6 py-4">
                          <div className="flex items-center">
                            {getEfficiencyIcon(analysis.efficiencyScore)}
                            <span className={`ml-2 inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getEfficiencyColor(analysis.efficiencyScore)}`}>
                              {getEfficiencyText(analysis.efficiencyScore)} ({analysis.efficiencyScore.toFixed(1)}%)
                            </span>
                          </div>
                        </td>
                        
                        <td className="px-6 py-4">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getPeriodColor(analysis.monthsInService)}`}>
                            {getPeriodText(analysis.monthsInService)}
                          </span>
                          <div className="text-xs text-gray-500 mt-1">
                            {analysis.monthsInService} ay
                          </div>
                        </td>
                        
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          <div className="flex items-center">
                            <Calendar className="h-4 w-4 text-gray-400 mr-1" />
                            {new Date(analysis.lastUpdated).toLocaleDateString('tr-TR')}
                          </div>
                        </td>
                        
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex space-x-2">
                            <Link
                              to={`/printer/${analysis.printerId}`}
                              className="text-blue-600 hover:text-blue-900 p-1 rounded hover:bg-blue-50"
                              title="Yazıcı Detayları"
                            >
                              <Eye className="h-4 w-4" />
                            </Link>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          ) : (
            filteredCostAnalyses.length === 0 ? (
              <div className="text-center py-12">
                <Calculator className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-2 text-sm font-medium text-gray-900">Maliyet analizi bulunamadı</h3>
                <p className="mt-1 text-sm text-gray-500">
                  {searchTerm || efficiencyFilter !== 'all' || periodFilter !== 'all'
                    ? 'Filtreleri değiştirmeyi deneyin.' 
                    : 'Henüz maliyet analizi kaydı bulunmuyor.'}
                </p>
                <div className="mt-6">
                  <Link
                    to="/add-cost-analysis"
                    className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    İlk Analizi Oluştur
                  </Link>
                </div>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Yazıcı Bilgileri
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Maliyet Bilgileri
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Verimlilik
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Dönem
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Analiz Tarihi
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        İşlemler
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredCostAnalyses.map((analysis) => (
                      <tr key={analysis.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4">
                          <div className="flex items-center">
                            <div className="flex-shrink-0 h-10 w-10">
                              <Printer className="h-10 w-10 text-gray-400" />
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-medium text-gray-900">
                                {analysis.printerModel || 'Bilinmeyen Model'}
                              </div>
                              <div className="text-sm text-gray-500">
                                <span className="font-medium">Atanan Departman:</span> {analysis.departmentName || 'Bilinmeyen Departman'}
                              </div>
                            </div>
                          </div>
                        </td>
                        
                        <td className="px-6 py-4">
                          <div className="space-y-1">
                            <div className="flex items-center text-sm">
                              <DollarSign className="h-4 w-4 text-green-500 mr-1" />
                              <span className="text-gray-900">Sayfa: ₺{analysis.costPerPage.toFixed(4)}</span>
                            </div>
                            <div className="flex items-center text-sm">
                              <DollarSign className="h-4 w-4 text-blue-500 mr-1" />
                              <span className="text-gray-900">Toplam: ₺{analysis.totalOperatingCost.toFixed(2)}</span>
                            </div>
                            <div className="text-xs text-gray-500">
                              {analysis.totalPagesPrinted.toLocaleString()} sayfa
                            </div>
                          </div>
                        </td>
                        
                        <td className="px-6 py-4">
                          <div className="flex items-center">
                            {getEfficiencyIcon(analysis.efficiencyScore)}
                            <span className={`ml-2 inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getEfficiencyColor(analysis.efficiencyScore)}`}>
                              {getEfficiencyText(analysis.efficiencyScore)} ({analysis.efficiencyScore.toFixed(1)}%)
                            </span>
                          </div>
                        </td>
                        
                        <td className="px-6 py-4">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getPeriodColor(analysis.monthsInService)}`}>
                            {getPeriodText(analysis.monthsInService)}
                          </span>
                          <div className="text-xs text-gray-500 mt-1">
                            {analysis.monthsInService} ay
                          </div>
                        </td>
                        
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          <div className="flex items-center">
                            <Calendar className="h-4 w-4 text-gray-400 mr-1" />
                            {new Date(analysis.analysisDate).toLocaleDateString('tr-TR')}
                          </div>
                        </td>
                        
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex space-x-2">
                            <Link
                              to={`/cost-analysis/${analysis.id}`}
                              className="text-blue-600 hover:text-blue-900 p-1 rounded hover:bg-blue-50"
                              title="Detayları Görüntüle"
                            >
                              <Eye className="h-4 w-4" />
                            </Link>
                            <Link
                              to={`/edit-cost-analysis/${analysis.id}`}
                              className="text-green-600 hover:text-green-900 p-1 rounded hover:bg-green-50"
                              title="Düzenle"
                            >
                              <Edit className="h-4 w-4" />
                            </Link>
                            <button
                              onClick={() => handleDelete(analysis.id)}
                              className="text-red-600 hover:text-red-900 p-1 rounded hover:bg-red-50"
                              title="Sil"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
};

export default CostAnalysis; 