namespace Api.Features.TonerUsage.Dtos
{
    public class TonerUsageDto
    {
        public int Id { get; set; }
        public int PrinterId { get; set; }
        public string TonerModel { get; set; } = null!;
        public string TonerBrand { get; set; } = null!;
        public int PagesPrinted { get; set; }
        public DateTime InstallationDate { get; set; }
        public DateTime? ReplacementDate { get; set; }
        public decimal TonerCost { get; set; }
        public int ExpectedPages { get; set; }
        public string Status { get; set; } = null!;
        public DateTime CreatedAt { get; set; }
        public DateTime UpdatedAt { get; set; }
        
        // Hesaplanmış alanlar
        public decimal CostPerPage { get; set; }
        public int RemainingPages { get; set; }
        public decimal EfficiencyPercentage { get; set; }
    }

    public class CreateTonerUsageDto
    {
        public int PrinterId { get; set; }
        public string TonerModel { get; set; } = null!;
        public string TonerBrand { get; set; } = null!;
        public int PagesPrinted { get; set; }
        public DateTime UsageDate { get; set; }
        public decimal TonerCost { get; set; }
        public int ExpectedPages { get; set; }
        public string Status { get; set; } = null!;
    }

    public class UpdateTonerUsageDto
    {
        public string? TonerModel { get; set; }
        public string? TonerBrand { get; set; }
        public int? PagesPrinted { get; set; }
        public DateTime? UsageDate { get; set; }
        public decimal? TonerCost { get; set; }
        public int? ExpectedPages { get; set; }
        public string? Status { get; set; }
    }

    public class TonerStatisticsDto
    {
        public int TotalTonerUsages { get; set; }
        public decimal TotalTonerCost { get; set; }
        public int TotalPagesPrinted { get; set; }
        public decimal AverageCostPerPage { get; set; }
        public List<TonerModelStatisticsDto> ModelStatistics { get; set; } = new List<TonerModelStatisticsDto>();
    }

    public class TonerModelStatisticsDto
    {
        public string TonerModel { get; set; } = null!;
        public string TonerBrand { get; set; } = null!;
        public int UsageCount { get; set; }
        public decimal TotalCost { get; set; }
        public int TotalPages { get; set; }
        public decimal CostPerPage { get; set; }
        public decimal AverageEfficiency { get; set; }
    }
} 