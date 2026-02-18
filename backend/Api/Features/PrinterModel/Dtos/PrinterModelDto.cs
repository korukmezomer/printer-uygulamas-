namespace Api.Features.PrinterModel.Dtos
{
    public class PrinterModelDto
    {
        public int Id { get; set; }
        public string Brand { get; set; } = null!;
        public string Model { get; set; } = null!;
        public string? Description { get; set; }
        public int AverageLifetimePages { get; set; }
        public decimal AverageTonerCost { get; set; }
        public decimal AverageSparePartCost { get; set; }
        public decimal AverageFailureRate { get; set; }
        public decimal AverageMaintenanceCost { get; set; }
        public int AveragePagesPerMonth { get; set; }
        public bool IsColor { get; set; }
        public bool IsNetwork { get; set; }
        public bool IsWireless { get; set; }
        public string? TechnicalSpecs { get; set; }
        public bool IsActive { get; set; }
        public DateTime CreatedAt { get; set; }
        public DateTime UpdatedAt { get; set; }
        
        // Hesaplanmış alanlar
        public int PrinterCount { get; set; }
        public decimal TotalCostPerPage { get; set; }
        public decimal ReliabilityScore { get; set; }
        public decimal CostEfficiencyScore { get; set; }
    }

    public class CreatePrinterModelDto
    {
        public string Brand { get; set; } = null!;
        public string Model { get; set; } = null!;
        public string? Description { get; set; }
        public int AverageLifetimePages { get; set; }
        public decimal AverageTonerCost { get; set; }
        public decimal AverageSparePartCost { get; set; }
        public decimal AverageFailureRate { get; set; }
        public decimal AverageMaintenanceCost { get; set; }
        public int AveragePagesPerMonth { get; set; }
        public bool IsColor { get; set; }
        public bool IsNetwork { get; set; }
        public bool IsWireless { get; set; }
        public string? TechnicalSpecs { get; set; }
    }

    public class UpdatePrinterModelDto
    {
        public string? Brand { get; set; }
        public string? Model { get; set; }
        public string? Description { get; set; }
        public int? AverageLifetimePages { get; set; }
        public decimal? AverageTonerCost { get; set; }
        public decimal? AverageSparePartCost { get; set; }
        public decimal? AverageFailureRate { get; set; }
        public decimal? AverageMaintenanceCost { get; set; }
        public int? AveragePagesPerMonth { get; set; }
        public bool? IsColor { get; set; }
        public bool? IsNetwork { get; set; }
        public bool? IsWireless { get; set; }
        public string? TechnicalSpecs { get; set; }
        public bool? IsActive { get; set; }
    }

    public class PrinterModelComparisonDto
    {
        public int TotalModels { get; set; }
        public List<ModelPerformanceDto> ModelPerformances { get; set; } = new List<ModelPerformanceDto>();
        public List<ModelCostAnalysisDto> CostAnalyses { get; set; } = new List<ModelCostAnalysisDto>();
        public List<ModelReliabilityDto> ReliabilityScores { get; set; } = new List<ModelReliabilityDto>();
    }

    public class ModelPerformanceDto
    {
        public int Id { get; set; }
        public string Brand { get; set; } = null!;
        public string Model { get; set; } = null!;
        public int PrinterCount { get; set; }
        public decimal AverageCostPerPage { get; set; }
        public decimal AverageFailureRate { get; set; }
        public decimal AverageMaintenanceCost { get; set; }
        public decimal ReliabilityScore { get; set; }
        public decimal CostEfficiencyScore { get; set; }
    }

    public class ModelCostAnalysisDto
    {
        public int ModelId { get; set; }
        public string ModelName { get; set; } = null!;
        public decimal TotalPurchaseCost { get; set; }
        public decimal TotalOperatingCost { get; set; }
        public decimal TotalCostPerPage { get; set; }
        public decimal TotalCostPerYear { get; set; }
        public int TotalPagesPrinted { get; set; }
    }

    public class ModelReliabilityDto
    {
        public int ModelId { get; set; }
        public string ModelName { get; set; } = null!;
        public int TotalFailures { get; set; }
        public decimal FailureRate { get; set; }
        public decimal AverageDowntime { get; set; }
        public decimal ReliabilityScore { get; set; }
        public int TotalMaintenances { get; set; }
    }
} 