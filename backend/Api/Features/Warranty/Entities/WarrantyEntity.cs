using Api.Entities;
using Api.Features.Printer.Entities;
using Api.Features.Maintenance.Entities;

namespace Api.Features.Warranty.Entities
{
    public class WarrantyEntity : BaseEntity
    {
        public int PrinterId { get; set; }
        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }
        public string WarrantyProvider { get; set; } = null!;
        public string? CoverageDetails { get; set; }
        public WarrantyType Type { get; set; }
        public WarrantyStatus Status { get; set; } = WarrantyStatus.Active;
        public string? ContractNumber { get; set; }
        public decimal? ContractValue { get; set; }
        public string? ContactPerson { get; set; }
        public string? ContactPhone { get; set; }
        public string? ContactEmail { get; set; }
        public string? Notes { get; set; }
        
        // Navigation Properties
        public virtual PrinterEntity Printer { get; set; } = null!;
        public virtual ICollection<MaintenanceEntity> WarrantyMaintenances { get; set; } = new List<MaintenanceEntity>();
    }

    public enum WarrantyType
    {
        Manufacturer,
        Extended,
        Service,
        Parts,
        Labor
    }

    public enum WarrantyStatus
    {
        Active,
        Expired,
        Pending,
        Cancelled
    }
} 