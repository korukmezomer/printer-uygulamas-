namespace Api.Features.Warranty.Dtos
{
    public class WarrantyDto
    {
        public int Id { get; set; }
        public int PrinterId { get; set; }
        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }
        public string WarrantyProvider { get; set; } = null!;
        public string? CoverageDetails { get; set; }
        public string Type { get; set; } = null!;
        public string Status { get; set; } = null!;
        public string? ContractNumber { get; set; }
        public decimal? ContractValue { get; set; }
        public string? ContactPerson { get; set; }
        public string? ContactPhone { get; set; }
        public string? ContactEmail { get; set; }
        public string? Notes { get; set; }
        public DateTime CreatedAt { get; set; }
        public DateTime UpdatedAt { get; set; }
        
        // Hesaplanmış alanlar
        public string PrinterModel { get; set; } = null!;
        public string PrinterLocation { get; set; } = null!;
        public int DaysRemaining { get; set; }
        public bool IsExpired { get; set; }
        public bool IsExpiringSoon { get; set; }
        public int WarrantyMaintenanceCount { get; set; }
    }

    public class CreateWarrantyDto
    {
        public int PrinterId { get; set; }
        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }
        public string WarrantyProvider { get; set; } = null!;
        public string? CoverageDetails { get; set; }
        public string Type { get; set; } = null!;
        public string? ContractNumber { get; set; }
        public decimal? ContractValue { get; set; }
        public string? ContactPerson { get; set; }
        public string? ContactPhone { get; set; }
        public string? ContactEmail { get; set; }
        public string? Notes { get; set; }
    }

    public class UpdateWarrantyDto
    {
        public DateTime? StartDate { get; set; }
        public DateTime? EndDate { get; set; }
        public string? WarrantyProvider { get; set; }
        public string? CoverageDetails { get; set; }
        public string? Type { get; set; }
        public string? Status { get; set; }
        public string? ContractNumber { get; set; }
        public decimal? ContractValue { get; set; }
        public string? ContactPerson { get; set; }
        public string? ContactPhone { get; set; }
        public string? ContactEmail { get; set; }
        public string? Notes { get; set; }
    }

    public class WarrantyStatisticsDto
    {
        public int TotalWarranties { get; set; }
        public int ActiveWarranties { get; set; }
        public int ExpiredWarranties { get; set; }
        public int ExpiringSoonWarranties { get; set; }
        public decimal TotalContractValue { get; set; }
        public List<WarrantyTypeStatisticsDto> TypeStatistics { get; set; } = new List<WarrantyTypeStatisticsDto>();
        public List<WarrantyProviderStatisticsDto> ProviderStatistics { get; set; } = new List<WarrantyProviderStatisticsDto>();
    }

    public class WarrantyTypeStatisticsDto
    {
        public string Type { get; set; } = null!;
        public int Count { get; set; }
        public decimal TotalValue { get; set; }
        public int ActiveCount { get; set; }
        public decimal AverageValue { get; set; }
    }

    public class WarrantyProviderStatisticsDto
    {
        public string Provider { get; set; } = null!;
        public int WarrantyCount { get; set; }
        public decimal TotalValue { get; set; }
        public int ActiveCount { get; set; }
        public int MaintenanceCount { get; set; }
    }
} 