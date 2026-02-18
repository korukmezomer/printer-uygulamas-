using Microsoft.Extensions.DependencyInjection;
using Api.Features.User.Repositories;
using Api.Features.User.Services;
using Api.Features.Printer.Repositories;
using Api.Features.Printer.Services;
using Api.Features.PrinterModel.Repositories;
using Api.Features.PrinterModel.Services;
using Api.Features.Supplier.Repositories;
using Api.Features.Supplier.Services;
using Api.Features.SparePart.Repositories;
using Api.Features.SparePart.Services;
using Api.Features.SparePartUsage.Repositories;
using Api.Features.SparePartUsage.Services;
using Api.Features.TonerUsage.Repositories;
using Api.Features.TonerUsage.Services;
using Api.Features.Maintenance.Repositories;
using Api.Features.Maintenance.Services;
using Api.Features.Failure.Repositories;
using Api.Features.Failure.Services;
using Api.Features.Assignment.Repositories;
using Api.Features.Assignment.Services;
using Api.Features.Warranty.Repositories;
using Api.Features.Warranty.Services;
using Api.Features.CostAnalysis.Repositories;
using Api.Features.CostAnalysis.Services;
using Api.Features.Department.Repositories;
using Api.Features.Department.Services;
using Api.Features.Auth.Repositories;
using Api.Features.Auth.Services;

namespace Api.Infrastructure
{
    public static class DependencyInjection
    {
        public static IServiceCollection AddApplicationServices(this IServiceCollection services)
        {
            // User
            services.AddScoped<UserRepository>();
            services.AddScoped<UserService>();
            
            // Printer
            services.AddScoped<IPrinterRepository, PrinterRepository>();
            services.AddScoped<IPrinterService, PrinterService>();
            
            // PrinterModel
            services.AddScoped<IPrinterModelRepository, PrinterModelRepository>();
            services.AddScoped<IPrinterModelService, PrinterModelService>();
            
            // Supplier
            services.AddScoped<ISupplierRepository, SupplierRepository>();
            services.AddScoped<ISupplierService, SupplierService>();
            
            // SparePart
            services.AddScoped<SparePartRepository>();
            services.AddScoped<ISparePartService, SparePartService>();
            
            // SparePartUsage
            services.AddScoped<SparePartUsageRepository>();
            services.AddScoped<SparePartUsageService>();
            
            // TonerUsage
            services.AddScoped<TonerUsageRepository>();
            services.AddScoped<ITonerUsageService, TonerUsageService>();
            
            // Maintenance
            services.AddScoped<IMaintenanceRepository, MaintenanceRepository>();
            services.AddScoped<IMaintenanceService, MaintenanceService>();
            
            // Failure
            services.AddScoped<IFailureRepository, FailureRepository>();
            services.AddScoped<IFailureService, FailureService>();
            
            // Assignment
            services.AddScoped<AssignmentRepository>();
            services.AddScoped<IAssignmentService, AssignmentService>();
            
            // Warranty
            services.AddScoped<WarrantyRepository>();
            services.AddScoped<WarrantyService>();
            
            // CostAnalysis
            services.AddScoped<CostAnalysisRepository>();
            services.AddScoped<CostAnalysisService>();
            
            // Department
            services.AddScoped<DepartmentRepository>();
            services.AddScoped<DepartmentService>();
            
            // Auth
            services.AddScoped<AuthRepository>();
            services.AddScoped<AuthService>();
            
            return services;
        }
    }
}
