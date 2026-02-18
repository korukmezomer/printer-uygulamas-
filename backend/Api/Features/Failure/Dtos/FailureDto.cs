namespace Api.Features.Failure.Dtos
{
    public class FailureDto
    {
        public int Id { get; set; }
        public int PrinterId { get; set; }
        public string Type { get; set; } = null!;
        public string Description { get; set; } = null!;
        public DateTime FailureDate { get; set; }
        public DateTime? ResolvedDate { get; set; }
        public bool IsRecurring { get; set; }
        public string? Solution { get; set; }
        public string? Technician { get; set; }
        public string? Company { get; set; }
        public string Severity { get; set; } = null!;
        public string Status { get; set; } = null!;
        public decimal? RepairCost { get; set; }
        public int? DowntimeHours { get; set; }
        public string? ErrorCode { get; set; }
        public string? Notes { get; set; }
        public DateTime CreatedAt { get; set; }
        public DateTime UpdatedAt { get; set; }
        
        // Hesaplanmış alanlar
        public string PrinterModel { get; set; } = null!;
        public string PrinterLocation { get; set; } = null!;
        public int ResolutionTimeHours { get; set; }
        public decimal DowntimeCost { get; set; }
        public bool IsResolved { get; set; }
        public int RelatedSparePartsCount { get; set; }
    }

    public class CreateFailureDto
    {
        public int PrinterId { get; set; }
        public string Type { get; set; } = null!;
        public string Description { get; set; } = null!;
        public DateTime FailureDate { get; set; }
        public string Severity { get; set; } = null!;
        public string? ErrorCode { get; set; }
        public string? Notes { get; set; }
    }

    public class UpdateFailureDto
    {
        public string? Type { get; set; }
        public string? Description { get; set; }
        public DateTime? FailureDate { get; set; }
        public DateTime? ResolvedDate { get; set; }
        public bool? IsRecurring { get; set; }
        public string? Solution { get; set; }
        public string? Technician { get; set; }
        public string? Company { get; set; }
        public string? Severity { get; set; }
        public string? Status { get; set; }
        public decimal? RepairCost { get; set; }
        public int? DowntimeHours { get; set; }
        public string? ErrorCode { get; set; }
        public string? Notes { get; set; }
    }

    public class FailureStatisticsDto
    {
        public int TotalFailures { get; set; }
        public int OpenFailures { get; set; }
        public int ResolvedFailures { get; set; }
        public int RecurringFailures { get; set; }
        public decimal TotalRepairCost { get; set; }
        public int TotalDowntimeHours { get; set; }
        public decimal AverageResolutionTime { get; set; }
        public List<FailureTypeStatisticsDto> TypeStatistics { get; set; } = new List<FailureTypeStatisticsDto>();
        public List<FailureSeverityStatisticsDto> SeverityStatistics { get; set; } = new List<FailureSeverityStatisticsDto>();
        public List<PrinterFailureStatisticsDto> PrinterStatistics { get; set; } = new List<PrinterFailureStatisticsDto>();
    }

    public class FailureTypeStatisticsDto
    {
        public string Type { get; set; } = null!;
        public int Count { get; set; }
        public decimal TotalCost { get; set; }
        public int TotalDowntime { get; set; }
        public decimal AverageResolutionTime { get; set; }
        public int RecurringCount { get; set; }
    }

    public class FailureSeverityStatisticsDto
    {
        public string Severity { get; set; } = null!;
        public int Count { get; set; }
        public decimal TotalCost { get; set; }
        public int TotalDowntime { get; set; }
        public decimal AverageCost { get; set; }
    }

    public class PrinterFailureStatisticsDto
    {
        public int PrinterId { get; set; }
        public string PrinterModel { get; set; } = null!;
        public string Location { get; set; } = null!;
        public int FailureCount { get; set; }
        public decimal TotalRepairCost { get; set; }
        public int TotalDowntime { get; set; }
        public decimal AverageResolutionTime { get; set; }
        public int RecurringFailures { get; set; }
    }
} 