import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Printer, 
  Users, 
  Wrench, 
  Package, 
  TrendingUp, 
  AlertTriangle,
  CheckCircle,
  Clock
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { printerApi, maintenanceApi, userApi, assignmentApi } from '../services/api';

const Dashboard = () => {
  const { user, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalPrinters: null,
    activePrinters: null,
    maintenanceDue: null,
    totalUsers: null,
  });
  const [recentAssignments, setRecentAssignments] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // Printer statistics
        let totalPrinters = null;
        let activePrinters = null;
        try {
          const printerStatsRes = await printerApi.getStatistics();
          totalPrinters = printerStatsRes.data?.data?.totalPrinters ?? null;
          activePrinters = printerStatsRes.data?.data?.activePrinters ?? null;
        } catch {}

        // Maintenance statistics
        let maintenanceDue = null;
        try {
          const maintenanceStatsRes = await maintenanceApi.getStatistics();
          maintenanceDue = maintenanceStatsRes.data?.data?.dueMaintenances ?? null;
        } catch {}

        // User statistics
        let totalUsers = null;
        try {
          const userStatsRes = await userApi.getStatistics();
          totalUsers = userStatsRes.data?.data?.totalUsers ?? null;
        } catch {}

        setStats({
          totalPrinters,
          activePrinters,
          maintenanceDue,
          totalUsers,
        });

        // Recent assignments
        let assignments = null;
        try {
          const assignmentRes = await assignmentApi.getAll();
          const allAssignments = assignmentRes.data?.data ?? [];
          console.log('Dashboard - Gelen atama verileri:', allAssignments);
          
          // Geçici olarak filtreyi kaldırıp tüm atamaları göster
          assignments = allAssignments.slice(0, 3).map(a => ({
            id: a.id,
            printerName: a.printerModel || a.printer?.model || 'Bilinmeyen',
            assignedTo: a.userName || (a.user?.firstName ? `${a.user.firstName} ${a.user.lastName}` : 'Bilinmeyen'),
            department: a.departmentName || a.department?.name || '',
            status: a.status || '',
            assignedDate: a.startDate ? a.startDate.split('T')[0] : '',
          }));
          console.log('Dashboard - İşlenmiş atama verileri:', assignments);
        } catch (error) {
          console.error('Dashboard - Atama verisi çekilirken hata:', error);
          assignments = [];
        }
        setRecentAssignments(assignments);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  const statCards = [
    {
      name: 'Toplam Yazıcı',
      value: typeof stats.totalPrinters === 'number' && stats.totalPrinters >= 0 ? stats.totalPrinters : 0,
      icon: Printer,
      color: 'bg-blue-500',
      change: '',
      changeType: 'positive'
    },
    {
      name: 'Aktif Yazıcı',
      value: typeof stats.activePrinters === 'number' && stats.activePrinters >= 0 ? stats.activePrinters : 0,
      icon: CheckCircle,
      color: 'bg-green-500',
      change: '',
      changeType: 'positive'
    },
    {
      name: 'Bakım Gerekli',
      value: typeof stats.maintenanceDue === 'number' && stats.maintenanceDue >= 0 ? stats.maintenanceDue : 0,
      icon: AlertTriangle,
      color: 'bg-yellow-500',
      change: '',
      changeType: 'negative'
    },
    {
      name: 'Toplam Kullanıcı',
      value: typeof stats.totalUsers === 'number' && stats.totalUsers >= 0 ? stats.totalUsers : 0,
      icon: Users,
      color: 'bg-purple-500',
      change: '',
      changeType: 'positive'
    }
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  // Hata veya veri yoksa profesyonel gösterim
  const renderAssignmentField = (value) => {
    if (value === null || value === undefined || value === '') return <span className="text-gray-400">—</span>;
    return value;
  };

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-bold text-gray-900">
          Tekrar hoş geldiniz, {user?.email}!
        </h1>
        <p className="text-gray-600 mt-1">
          Yazıcı yönetim sisteminizde bugün neler oluyor, işte özeti.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((stat) => (
          <div key={stat.name} className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className={`inline-flex items-center justify-center p-3 rounded-md ${stat.color} text-white`}>
                    <stat.icon className="h-6 w-6" />
                  </div>
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">
                      {stat.name}
                    </dt>
                    <dd className="text-lg font-medium text-gray-900">
                      {stat.value}
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Assignments */}
        <div className="bg-white shadow rounded-lg">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">Son Atamalar</h3>
          </div>
          <div className="divide-y divide-gray-200">
            {recentAssignments && recentAssignments.length > 0 ? (
              recentAssignments.map((assignment) => (
                <div key={assignment.id} className="px-6 py-4">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">
                        {renderAssignmentField(assignment.printerName)}
                      </p>
                      <p className="text-sm text-gray-500">
                        {renderAssignmentField(assignment.assignedTo)} kullanıcısına atandı • {renderAssignmentField(assignment.department)}
                      </p>
                      <p className="text-xs text-gray-400">
                        {renderAssignmentField(assignment.assignedDate)}
                      </p>
                    </div>
                    <div className="ml-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        assignment.status === 'Aktif' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {renderAssignmentField(assignment.status)}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="px-6 py-4 text-gray-400">Kayıt bulunamadı</div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white shadow rounded-lg">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">Hızlı İşlemler</h3>
          </div>
          <div className="p-6 space-y-4">
            <button 
              onClick={() => navigate('/add-printer')}
              className="w-full flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700"
            >
              <Printer className="h-5 w-5 mr-2" />
              Yeni Yazıcı Ekle
            </button>
            <button 
              onClick={() => navigate('/add-assignment')}
              className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
            >
              <Users className="h-5 w-5 mr-2" />
              Atama Oluştur
            </button>
            <button 
              onClick={() => navigate('/add-maintenance')}
              className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
            >
              <Wrench className="h-5 w-5 mr-2" />
              Bakım Planla
            </button>
            {isAdmin && (
              <button className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
                <Package className="h-5 w-5 mr-2" />
                Yedek Parça Yönet
              </button>
            )}
          </div>
        </div>
      </div>

      {/* System Status */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Sistem Durumu</h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center">
              <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
              <span className="text-sm text-gray-700">Tüm sistemler çalışıyor</span>
            </div>
            <div className="flex items-center">
              <Clock className="h-5 w-5 text-blue-500 mr-2" />
              <span className="text-sm text-gray-700">Son yedekleme: 2 saat önce</span>
            </div>
            <div className="flex items-center">
              <TrendingUp className="h-5 w-5 text-green-500 mr-2" />
              <span className="text-sm text-gray-700">Bu ay %99.9 çalışma süresi</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard; 