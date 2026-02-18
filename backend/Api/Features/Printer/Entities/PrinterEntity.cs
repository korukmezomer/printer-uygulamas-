using Api.Entities;
using Api.Features.TonerUsage.Entities;
using Api.Features.Maintenance.Entities;
using Api.Features.SparePartUsage.Entities;
using Api.Features.Failure.Entities;
using Api.Features.Assignment.Entities;
using Api.Features.CostAnalysis.Entities;
using Api.Features.Warranty.Entities;
using Api.Features.PrinterModel.Entities;
using Api.Features.Supplier.Entities;
using Api.Features.Department.Entities;

namespace Api.Features.Printer.Entities
{
    public class PrinterEntity : BaseEntity
    {
        public string SerialNumber { get; set; } = null!;
        public string DepartmentOrRoom { get; set; } = null!; // Müdürlük/Bölüm
        public int Quantity { get; set; } = 1;
        public PrinterStatus Status { get; set; } = PrinterStatus.Active;
        public DateTime PurchaseDate { get; set; }
        public decimal PurchasePrice { get; set; }
        public int TotalPagesPrinted { get; set; } = 0;
        public DateTime LastMaintenanceDate { get; set; }
        public string? Notes { get; set; }
        
        // İlişkiler
        public int? PrinterModelId { get; set; } // Nullable - bazı yazıcıların modeli olmayabilir
        public int? SupplierId { get; set; }
        public int? DepartmentId { get; set; }
        
        // Navigation Properties
        public virtual ICollection<TonerUsageEntity> TonerUsages { get; set; } = new List<TonerUsageEntity>();
        public virtual ICollection<MaintenanceEntity> Maintenances { get; set; } = new List<MaintenanceEntity>();
        public virtual ICollection<SparePartUsageEntity> SparePartUsages { get; set; } = new List<SparePartUsageEntity>();
        public virtual ICollection<FailureEntity> Failures { get; set; } = new List<FailureEntity>();
        public virtual ICollection<AssignmentEntity> Assignments { get; set; } = new List<AssignmentEntity>();
        public virtual ICollection<CostAnalysisEntity> CostAnalyses { get; set; } = new List<CostAnalysisEntity>();
        public virtual ICollection<WarrantyEntity> Warranties { get; set; } = new List<WarrantyEntity>();
        
        // Navigation properties
        public virtual PrinterModelEntity? PrinterModel { get; set; }
        public virtual SupplierEntity? Supplier { get; set; }
        public virtual DepartmentEntity? Department { get; set; }
    }

    public enum PrinterStatus
    {
        Active,
        Inactive,
        UnderMaintenance,
        Retired
    }
} 