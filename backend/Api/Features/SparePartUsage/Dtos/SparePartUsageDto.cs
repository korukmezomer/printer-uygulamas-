namespace Api.Features.SparePartUsage.Dtos
{
    public class SparePartUsageDto
    {
        public int Id { get; set; }
        public int SparePartId { get; set; }
        public int PrinterId { get; set; }
        public DateTime InstallDate { get; set; }
        public DateTime? RemovalDate { get; set; }
        public decimal Cost { get; set; }
        public string? Technician { get; set; }
        public string? Company { get; set; }
        public string Status { get; set; } = null!;
        public string? Reason { get; set; }
        public string? Notes { get; set; }
        public int? PagesPrinted { get; set; }
        public DateTime CreatedAt { get; set; }
        public DateTime UpdatedAt { get; set; }
        
        // Hesaplanmış alanlar
        public string SparePartName { get; set; } = null!;
        public string PrinterModel { get; set; } = null!;
        public string PrinterLocation { get; set; } = null!;
        public int DaysInstalled { get; set; }
        public decimal CostPerPage { get; set; }
        public decimal EfficiencyPercentage { get; set; }
    }

    public class CreateSparePartUsageDto
    {
        public int SparePartId { get; set; }
        public int PrinterId { get; set; }
        public DateTime InstallDate { get; set; }
        public decimal Cost { get; set; }
        public string? Technician { get; set; }
        public string? Company { get; set; }
        public string? Reason { get; set; }
        public string? Notes { get; set; }
    }

    public class UpdateSparePartUsageDto
    {
        public DateTime? InstallDate { get; set; }
        public DateTime? RemovalDate { get; set; }
        public decimal? Cost { get; set; }
        public string? Technician { get; set; }
        public string? Company { get; set; }
        public string? Status { get; set; }
        public string? Reason { get; set; }
        public string? Notes { get; set; }
        public int? PagesPrinted { get; set; }
    }

    public class SparePartUsageStatisticsDto
    {
        public int TotalUsages { get; set; }
        public decimal TotalCost { get; set; }
        public int TotalPagesPrinted { get; set; }
        public decimal AverageCostPerPage { get; set; }
        public List<SparePartUsageByTypeDto> UsageByType { get; set; } = new List<SparePartUsageByTypeDto>();
        public List<SparePartUsageByPrinterDto> UsageByPrinter { get; set; } = new List<SparePartUsageByPrinterDto>();
    }

    public class SparePartUsageByTypeDto
    {
        public string PartType { get; set; } = null!;
        public int UsageCount { get; set; }
        public decimal TotalCost { get; set; }
        public int TotalPages { get; set; }
        public decimal AverageLifetime { get; set; }
        public decimal CostPerPage { get; set; }
    }

    public class SparePartUsageByPrinterDto
    {
        public int PrinterId { get; set; }
        public string PrinterModel { get; set; } = null!;
        public string Location { get; set; } = null!;
        public int UsageCount { get; set; }
        public decimal TotalCost { get; set; }
        public int TotalPages { get; set; }
        public decimal CostPerPage { get; set; }
    }
} 