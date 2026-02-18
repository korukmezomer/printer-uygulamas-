using Microsoft.EntityFrameworkCore;
using Api.Entities;
using Api.Features.User.Entities;
using Api.Features.Printer.Entities;
using Api.Features.PrinterModel.Entities;
using Api.Features.Supplier.Entities;
using Api.Features.SparePart.Entities;
using Api.Features.SparePartUsage.Entities;
using Api.Features.TonerUsage.Entities;
using Api.Features.Maintenance.Entities;
using Api.Features.Failure.Entities;
using Api.Features.Assignment.Entities;
using Api.Features.Warranty.Entities;
using Api.Features.CostAnalysis.Entities;
using Api.Features.Department.Entities;
using System.Linq.Expressions;

namespace Api
{
    public class KozmetikAppDbContext : DbContext
    {
        public KozmetikAppDbContext(DbContextOptions<KozmetikAppDbContext> options) : base(options) { }

        // User
        public DbSet<UserEntity> Users { get; set; }
        
        // Printer Management
        public DbSet<PrinterEntity> Printers { get; set; }
        public DbSet<PrinterModelEntity> PrinterModels { get; set; }
        public DbSet<SupplierEntity> Suppliers { get; set; }
        public DbSet<SparePartEntity> SpareParts { get; set; }
        public DbSet<SparePartUsageEntity> SparePartUsages { get; set; }
        public DbSet<TonerUsageEntity> TonerUsages { get; set; }
        public DbSet<MaintenanceEntity> Maintenances { get; set; }
        public DbSet<FailureEntity> Failures { get; set; }
        public DbSet<AssignmentEntity> Assignments { get; set; }
        public DbSet<WarrantyEntity> Warranties { get; set; }
        public DbSet<CostAnalysisEntity> CostAnalyses { get; set; }
        public DbSet<DepartmentEntity> Departments { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);
            
            // Soft delete global filter
            foreach (var entityType in modelBuilder.Model.GetEntityTypes())
            {
                if (typeof(BaseEntity).IsAssignableFrom(entityType.ClrType))
                {
                    var parameter = Expression.Parameter(entityType.ClrType, "e");
                    var prop = Expression.Property(parameter, nameof(BaseEntity.IsActive));
                    var filter = Expression.Lambda(Expression.Equal(prop, Expression.Constant(true)), parameter);
                    modelBuilder.Entity(entityType.ClrType).HasQueryFilter(filter);
                }
            }
        }
    }
} 