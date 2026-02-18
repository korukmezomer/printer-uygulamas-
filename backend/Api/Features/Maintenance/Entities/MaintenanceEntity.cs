using Api.Entities;
using Api.Features.Printer.Entities;

namespace Api.Features.Maintenance.Entities
{
    public class MaintenanceEntity : BaseEntity
    {
        public int PrinterId { get; set; }
        public MaintenanceType Type { get; set; }
        public string Description { get; set; } = null!;
        public DateTime MaintenanceDate { get; set; }
        public decimal Cost { get; set; }
        public string? Technician { get; set; }
        public string? Company { get; set; } // Bakım yapan şirket
        public MaintenanceStatus Status { get; set; } = MaintenanceStatus.Completed;
        public DateTime? NextMaintenanceDate { get; set; }
        public string? Notes { get; set; }
        
        // Navigation Property
        public virtual PrinterEntity Printer { get; set; } = null!;
    }

    public enum MaintenanceType
    {
        Preventive,
        Corrective,
        Emergency,
        Upgrade
    }

    public enum MaintenanceStatus
    {
        Scheduled,
        InProgress,
        Completed,
        Cancelled
    }
} 