import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './contexts/AuthContext';
import PublicLayout from './components/layouts/PublicLayout';
import PrivateLayout from './components/layouts/PrivateLayout';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Printers from './pages/Printers';
import AddPrinter from './pages/AddPrinter';
import PrinterDetail from './pages/PrinterDetail';
import EditPrinter from './pages/EditPrinter';
import Assignments from './pages/Assignments';
import AddAssignment from './pages/AddAssignment';
import AssignmentDetail from './pages/AssignmentDetail';
import EditAssignment from './pages/EditAssignment';
import Maintenance from './pages/Maintenance';
import AddMaintenance from './pages/AddMaintenance';
import MaintenanceDetail from './pages/MaintenanceDetail';
import EditMaintenance from './pages/EditMaintenance';
import Failures from './pages/Failures';
import AddFailure from './pages/AddFailure';
import FailureDetail from './pages/FailureDetail';
import EditFailure from './pages/EditFailure';
import TonerUsage from './pages/TonerUsage';
import AddTonerUsage from './pages/AddTonerUsage';
import TonerUsageDetail from './pages/TonerUsageDetail';
import EditTonerUsage from './pages/EditTonerUsage';
import SpareParts from './pages/SpareParts';
import AddSparePart from './pages/AddSparePart';
import SparePartDetail from './pages/SparePartDetail';
import EditSparePart from './pages/EditSparePart';
import SparePartUsage from './pages/SparePartUsage';
import AddSparePartUsage from './pages/AddSparePartUsage';
import SparePartUsageDetail from './pages/SparePartUsageDetail';
import EditSparePartUsage from './pages/EditSparePartUsage';
import CostAnalysis from './pages/CostAnalysis';
import AddCostAnalysis from './pages/AddCostAnalysis';
import CostAnalysisDetail from './pages/CostAnalysisDetail';
import EditCostAnalysis from './pages/EditCostAnalysis';
import Warranties from './pages/Warranties';
import AddWarranty from './pages/AddWarranty';
import WarrantyDetail from './pages/WarrantyDetail';
import EditWarranty from './pages/EditWarranty';
import Suppliers from './pages/Suppliers';
import AddSupplier from './pages/AddSupplier';
import SupplierDetail from './pages/SupplierDetail';
import EditSupplier from './pages/EditSupplier';
import Departments from './pages/Departments';
import AddDepartment from './pages/AddDepartment';
import DepartmentDetail from './pages/DepartmentDetail';
import EditDepartment from './pages/EditDepartment';

import PrinterModels from './pages/PrinterModels';
import AddPrinterModel from './pages/AddPrinterModel';
import PrinterModelDetail from './pages/PrinterModelDetail';
import EditPrinterModel from './pages/EditPrinterModel';
import Users from './pages/Users';
import ProtectedRoute from './components/auth/ProtectedRoute';

function App() {
  return (
    <AuthProvider>
      <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <div className="min-h-screen bg-gray-50">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={
              <PublicLayout>
                <Home />
              </PublicLayout>
            } />
            <Route path="/login" element={
              <PublicLayout>
                <Login />
              </PublicLayout>
            } />
            <Route path="/register" element={
              <PublicLayout>
                <Register />
              </PublicLayout>
            } />

            {/* Protected Routes */}
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <PrivateLayout>
                  <Dashboard />
                </PrivateLayout>
              </ProtectedRoute>
            } />
            
            {/* Printer Management */}
            <Route path="/printers" element={
              <ProtectedRoute>
                <PrivateLayout>
                  <Printers />
                </PrivateLayout>
              </ProtectedRoute>
            } />
            <Route path="/add-printer" element={
              <ProtectedRoute>
                <PrivateLayout>
                  <AddPrinter />
                </PrivateLayout>
              </ProtectedRoute>
            } />
            <Route path="/printer/:id" element={
              <ProtectedRoute>
                <PrivateLayout>
                  <PrinterDetail />
                </PrivateLayout>
              </ProtectedRoute>
            } />
            <Route path="/edit-printer/:id" element={
              <ProtectedRoute>
                <PrivateLayout>
                  <EditPrinter />
                </PrivateLayout>
              </ProtectedRoute>
            } />
            
            {/* Assignment Management */}
            <Route path="/assignments" element={
              <ProtectedRoute>
                <PrivateLayout>
                  <Assignments />
                </PrivateLayout>
              </ProtectedRoute>
            } />
            <Route path="/add-assignment" element={
              <ProtectedRoute>
                <PrivateLayout>
                  <AddAssignment />
                </PrivateLayout>
              </ProtectedRoute>
            } />
            <Route path="/assignment/:id" element={
              <ProtectedRoute>
                <PrivateLayout>
                  <AssignmentDetail />
                </PrivateLayout>
              </ProtectedRoute>
            } />
            <Route path="/edit-assignment/:id" element={
              <ProtectedRoute>
                <PrivateLayout>
                  <EditAssignment />
                </PrivateLayout>
              </ProtectedRoute>
            } />
            
            {/* Maintenance Management */}
            <Route path="/maintenance" element={
              <ProtectedRoute>
                <PrivateLayout>
                  <Maintenance />
                </PrivateLayout>
              </ProtectedRoute>
            } />
            <Route path="/add-maintenance" element={
              <ProtectedRoute>
                <PrivateLayout>
                  <AddMaintenance />
                </PrivateLayout>
              </ProtectedRoute>
            } />
            <Route path="/maintenance/:id" element={
              <ProtectedRoute>
                <PrivateLayout>
                  <MaintenanceDetail />
                </PrivateLayout>
              </ProtectedRoute>
            } />
            <Route path="/edit-maintenance/:id" element={
              <ProtectedRoute>
                <PrivateLayout>
                  <EditMaintenance />
                </PrivateLayout>
              </ProtectedRoute>
            } />
            
            {/* Failure Management */}
            <Route path="/failures" element={
              <ProtectedRoute>
                <PrivateLayout>
                  <Failures />
                </PrivateLayout>
              </ProtectedRoute>
            } />
            <Route path="/add-failure" element={
              <ProtectedRoute>
                <PrivateLayout>
                  <AddFailure />
                </PrivateLayout>
              </ProtectedRoute>
            } />
            <Route path="/failure/:id" element={
              <ProtectedRoute>
                <PrivateLayout>
                  <FailureDetail />
                </PrivateLayout>
              </ProtectedRoute>
            } />
            <Route path="/edit-failure/:id" element={
              <ProtectedRoute>
                <PrivateLayout>
                  <EditFailure />
                </PrivateLayout>
              </ProtectedRoute>
            } />
            
            {/* Toner Usage Management */}
            <Route path="/toner-usage" element={
              <ProtectedRoute>
                <PrivateLayout>
                  <TonerUsage />
                </PrivateLayout>
              </ProtectedRoute>
            } />
            <Route path="/add-toner-usage" element={
              <ProtectedRoute>
                <PrivateLayout>
                  <AddTonerUsage />
                </PrivateLayout>
              </ProtectedRoute>
            } />
            <Route path="/toner-usage/:id" element={
              <ProtectedRoute>
                <PrivateLayout>
                  <TonerUsageDetail />
                </PrivateLayout>
              </ProtectedRoute>
            } />
            <Route path="/edit-toner-usage/:id" element={
              <ProtectedRoute>
                <PrivateLayout>
                  <EditTonerUsage />
                </PrivateLayout>
              </ProtectedRoute>
            } />
            
            {/* Spare Parts Management */}
            <Route path="/spare-parts" element={
              <ProtectedRoute>
                <PrivateLayout>
                  <SpareParts />
                </PrivateLayout>
              </ProtectedRoute>
            } />
            <Route path="/add-spare-part" element={
              <ProtectedRoute>
                <PrivateLayout>
                  <AddSparePart />
                </PrivateLayout>
              </ProtectedRoute>
            } />
            <Route path="/spare-part/:id" element={
              <ProtectedRoute>
                <PrivateLayout>
                  <SparePartDetail />
                </PrivateLayout>
              </ProtectedRoute>
            } />
            <Route path="/edit-spare-part/:id" element={
              <ProtectedRoute>
                <PrivateLayout>
                  <EditSparePart />
                </PrivateLayout>
              </ProtectedRoute>
            } />
            
            {/* Spare Part Usage Management */}
            <Route path="/spare-part-usage" element={
              <ProtectedRoute>
                <PrivateLayout>
                  <SparePartUsage />
                </PrivateLayout>
              </ProtectedRoute>
            } />
            <Route path="/add-spare-part-usage" element={
              <ProtectedRoute>
                <PrivateLayout>
                  <AddSparePartUsage />
                </PrivateLayout>
              </ProtectedRoute>
            } />
            <Route path="/spare-part-usage/:id" element={
              <ProtectedRoute>
                <PrivateLayout>
                  <SparePartUsageDetail />
                </PrivateLayout>
              </ProtectedRoute>
            } />
            <Route path="/edit-spare-part-usage/:id" element={
              <ProtectedRoute>
                <PrivateLayout>
                  <EditSparePartUsage />
                </PrivateLayout>
              </ProtectedRoute>
            } />
            
            {/* Cost Analysis Management */}
            <Route path="/cost-analysis" element={
              <ProtectedRoute>
                <PrivateLayout>
                  <CostAnalysis />
                </PrivateLayout>
              </ProtectedRoute>
            } />
            <Route path="/add-cost-analysis" element={
              <ProtectedRoute>
                <PrivateLayout>
                  <AddCostAnalysis />
                </PrivateLayout>
              </ProtectedRoute>
            } />
            <Route path="/cost-analysis/:id" element={
              <ProtectedRoute>
                <PrivateLayout>
                  <CostAnalysisDetail />
                </PrivateLayout>
              </ProtectedRoute>
            } />
            <Route path="/edit-cost-analysis/:id" element={
              <ProtectedRoute>
                <PrivateLayout>
                  <EditCostAnalysis />
                </PrivateLayout>
              </ProtectedRoute>
            } />
            
            {/* Warranty Management */}
            <Route path="/warranties" element={
              <ProtectedRoute>
                <PrivateLayout>
                  <Warranties />
                </PrivateLayout>
              </ProtectedRoute>
            } />
            <Route path="/add-warranty" element={
              <ProtectedRoute>
                <PrivateLayout>
                  <AddWarranty />
                </PrivateLayout>
              </ProtectedRoute>
            } />
            <Route path="/warranty/:id" element={
              <ProtectedRoute>
                <PrivateLayout>
                  <WarrantyDetail />
                </PrivateLayout>
              </ProtectedRoute>
            } />
            <Route path="/edit-warranty/:id" element={
              <ProtectedRoute>
                <PrivateLayout>
                  <EditWarranty />
                </PrivateLayout>
              </ProtectedRoute>
            } />
            
            {/* Supplier Management */}
            <Route path="/suppliers" element={
              <ProtectedRoute>
                <PrivateLayout>
                  <Suppliers />
                </PrivateLayout>
              </ProtectedRoute>
            } />
            <Route path="/add-supplier" element={
              <ProtectedRoute>
                <PrivateLayout>
                  <AddSupplier />
                </PrivateLayout>
              </ProtectedRoute>
            } />
            <Route path="/supplier/:id" element={
              <ProtectedRoute>
                <PrivateLayout>
                  <SupplierDetail />
                </PrivateLayout>
              </ProtectedRoute>
            } />
            <Route path="/edit-supplier/:id" element={
              <ProtectedRoute>
                <PrivateLayout>
                  <EditSupplier />
                </PrivateLayout>
              </ProtectedRoute>
            } />
            
            {/* Department Management */}
            <Route path="/departments" element={
              <ProtectedRoute>
                <PrivateLayout>
                  <Departments />
                </PrivateLayout>
              </ProtectedRoute>
            } />
            <Route path="/add-department" element={
              <ProtectedRoute>
                <PrivateLayout>
                  <AddDepartment />
                </PrivateLayout>
              </ProtectedRoute>
            } />
            <Route path="/department/:id" element={
              <ProtectedRoute>
                <PrivateLayout>
                  <DepartmentDetail />
                </PrivateLayout>
              </ProtectedRoute>
            } />
            <Route path="/edit-department/:id" element={
              <ProtectedRoute>
                <PrivateLayout>
                  <EditDepartment />
                </PrivateLayout>
              </ProtectedRoute>
            } />
            

            
            {/* Printer Model Management */}
            <Route path="/printer-models" element={
              <ProtectedRoute>
                <PrivateLayout>
                  <PrinterModels />
                </PrivateLayout>
              </ProtectedRoute>
            } />
            <Route path="/printer-model/:id" element={
              <ProtectedRoute>
                <PrivateLayout>
                  <PrinterModelDetail />
                </PrivateLayout>
              </ProtectedRoute>
            } />
            <Route path="/edit-printer-model/:id" element={
              <ProtectedRoute>
                <PrivateLayout>
                  <EditPrinterModel />
                </PrivateLayout>
              </ProtectedRoute>
            } />
            <Route path="/add-printer-model" element={
              <ProtectedRoute>
                <PrivateLayout>
                  <AddPrinterModel />
                </PrivateLayout>
              </ProtectedRoute>
            } />
            
            {/* User Management */}
            <Route path="/users" element={
              <ProtectedRoute adminOnly>
                <PrivateLayout>
                  <Users />
                </PrivateLayout>
              </ProtectedRoute>
            } />
          </Routes>
          <Toaster position="top-right" />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App; 