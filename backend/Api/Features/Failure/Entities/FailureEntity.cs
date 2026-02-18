using Api.Entities;
using Api.Features.Printer.Entities;
using Api.Features.SparePartUsage.Entities;

namespace Api.Features.Failure.Entities
{
    public class FailureEntity : BaseEntity
    {
        public int PrinterId { get; set; }
        public FailureType Type { get; set; }
        public string Description { get; set; } = null!;
        public DateTime FailureDate { get; set; }
        public DateTime? ResolvedDate { get; set; }
        public bool IsRecurring { get; set; } = false;
        public string? Solution { get; set; }
        public string? Technician { get; set; }
        public string? Company { get; set; }
        public FailureSeverity Severity { get; set; } = FailureSeverity.Medium;
        public FailureStatus Status { get; set; } = FailureStatus.Open;
        public decimal? RepairCost { get; set; }
        public int? DowntimeHours { get; set; } // Kesinti süresi (saat)
        public string? ErrorCode { get; set; }
        public string? Notes { get; set; }
        
        // Navigation Properties
        public virtual PrinterEntity Printer { get; set; } = null!;
        public virtual ICollection<SparePartUsageEntity> RelatedSpareParts { get; set; } = new List<SparePartUsageEntity>();
    }

    public enum FailureType
    {
        PaperJam,
        TonerIssue,
        NetworkIssue,
        HardwareFailure,
        SoftwareIssue,
        PowerIssue,
        PrintQuality,
        MechanicalFailure,
        ElectricalFailure,
        Other
    }

    public enum FailureSeverity
    {
        Low,
        Medium,
        High,
        Critical
    }

    public enum FailureStatus
    {
        Open,
        InProgress,
        Resolved,
        Closed,
        Cancelled
    }
} 