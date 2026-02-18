using Api.Entities;
using Api.Features.SparePart.Entities;
using Api.Features.Printer.Entities;

namespace Api.Features.SparePartUsage.Entities
{
    public class SparePartUsageEntity : BaseEntity
    {
        public int SparePartId { get; set; }
        public int PrinterId { get; set; }
        public DateTime InstallDate { get; set; }
        public DateTime? RemovalDate { get; set; }
        public decimal Cost { get; set; }
        public string? Technician { get; set; }
        public string? Company { get; set; }
        public SparePartUsageStatus Status { get; set; } = SparePartUsageStatus.Installed;
        public string? Reason { get; set; } // Değişim nedeni
        public string? Notes { get; set; }
        public int? PagesPrinted { get; set; } // Bu parça ile basılan sayfa sayısı
        
        // Navigation Properties
        public virtual SparePartEntity SparePart { get; set; } = null!;
        public virtual PrinterEntity Printer { get; set; } = null!;
    }

    public enum SparePartUsageStatus
    {
        Installed,
        Removed,
        Failed,
        UnderWarranty
    }
} 