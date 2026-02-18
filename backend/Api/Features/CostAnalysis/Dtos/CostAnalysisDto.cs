using System.ComponentModel.DataAnnotations;

namespace Api.Features.CostAnalysis.Dtos
{
    public class CostAnalysisDto
    {
        public int Id { get; set; }
        public int PrinterId { get; set; }
        public DateTime AnalysisDate { get; set; }
        public decimal TotalPurchaseCost { get; set; }
        public decimal TotalTonerCost { get; set; }
        public decimal TotalSparePartCost { get; set; }
        public decimal TotalMaintenanceCost { get; set; }
        public decimal TotalRepairCost { get; set; }
        public decimal TotalOperatingCost { get; set; }
        public int TotalPagesPrinted { get; set; }
        public decimal CostPerPage { get; set; }
        public decimal CostPerMonth { get; set; }
        public decimal CostPerYear { get; set; }
        public int MonthsInService { get; set; }
        public decimal AmortizationCost { get; set; }
        public decimal EfficiencyScore { get; set; }
        public string? AnalysisNotes { get; set; }
        public string? Recommendations { get; set; }
        public DateTime CreatedAt { get; set; }
        public DateTime UpdatedAt { get; set; }
        // Hesaplanmış alanlar
        public string PrinterModel { get; set; } = null!;
        public string DepartmentName { get; set; } = null!;
        public string LocationName { get; set; } = null!;
        public decimal ModelAverageCostPerPage { get; set; }
        public decimal ModelAverageEfficiency { get; set; }
    }

    public class CreateCostAnalysisDto
    {
        [Required]
        [Range(1, int.MaxValue, ErrorMessage = "PrinterId must be greater than 0")]
        public int PrinterId { get; set; }
        
        [Required]
        public DateTime AnalysisDate { get; set; }
        
        [Range(0, double.MaxValue, ErrorMessage = "TotalPurchaseCost must be non-negative")]
        public decimal TotalPurchaseCost { get; set; }
        
        [Range(0, double.MaxValue, ErrorMessage = "TotalTonerCost must be non-negative")]
        public decimal TotalTonerCost { get; set; }
        
        [Range(0, double.MaxValue, ErrorMessage = "TotalSparePartCost must be non-negative")]
        public decimal TotalSparePartCost { get; set; }
        
        [Range(0, double.MaxValue, ErrorMessage = "TotalMaintenanceCost must be non-negative")]
        public decimal TotalMaintenanceCost { get; set; }
        
        [Range(0, double.MaxValue, ErrorMessage = "TotalRepairCost must be non-negative")]
        public decimal TotalRepairCost { get; set; }
        
        [Range(0, double.MaxValue, ErrorMessage = "TotalOperatingCost must be non-negative")]
        public decimal TotalOperatingCost { get; set; }
        
        [Range(0, int.MaxValue, ErrorMessage = "TotalPagesPrinted must be non-negative")]
        public int TotalPagesPrinted { get; set; }
        
        [Range(0, double.MaxValue, ErrorMessage = "CostPerPage must be non-negative")]
        public decimal CostPerPage { get; set; }
        
        [Range(0, double.MaxValue, ErrorMessage = "CostPerMonth must be non-negative")]
        public decimal CostPerMonth { get; set; }
        
        [Range(0, double.MaxValue, ErrorMessage = "CostPerYear must be non-negative")]
        public decimal CostPerYear { get; set; }
        
        [Range(1, int.MaxValue, ErrorMessage = "MonthsInService must be at least 1")]
        public int MonthsInService { get; set; }
        
        [Range(0, double.MaxValue, ErrorMessage = "AmortizationCost must be non-negative")]
        public decimal AmortizationCost { get; set; }
        
        [Range(0, 100, ErrorMessage = "EfficiencyScore must be between 0 and 100")]
        public decimal EfficiencyScore { get; set; }
        
        [MaxLength(1000, ErrorMessage = "AnalysisNotes cannot exceed 1000 characters")]
        public string? AnalysisNotes { get; set; }
        
        [MaxLength(1000, ErrorMessage = "Recommendations cannot exceed 1000 characters")]
        public string? Recommendations { get; set; }
    }

    public class UpdateCostAnalysisDto
    {
        public DateTime? AnalysisDate { get; set; }
        public decimal? TotalPurchaseCost { get; set; }
        public decimal? TotalTonerCost { get; set; }
        public decimal? TotalSparePartCost { get; set; }
        public decimal? TotalMaintenanceCost { get; set; }
        public decimal? TotalRepairCost { get; set; }
        public decimal? TotalOperatingCost { get; set; }
        public int? TotalPagesPrinted { get; set; }
        public decimal? CostPerPage { get; set; }
        public decimal? CostPerMonth { get; set; }
        public decimal? CostPerYear { get; set; }
        public int? MonthsInService { get; set; }
        public decimal? AmortizationCost { get; set; }
        public decimal? EfficiencyScore { get; set; }
        public string? AnalysisNotes { get; set; }
        public string? Recommendations { get; set; }
    }

    public class CostAnalysisStatisticsDto
    {
        public int TotalAnalyses { get; set; }
        public decimal AverageCostPerPage { get; set; }
        public decimal AverageEfficiencyScore { get; set; }
        public decimal TotalOperatingCost { get; set; }
        public decimal TotalRepairCost { get; set; }
        public decimal TotalMaintenanceCost { get; set; }
        public decimal TotalTonerCost { get; set; }
        public decimal TotalSparePartCost { get; set; }
        public List<CostAnalysisByModelDto> ModelStatistics { get; set; } = new List<CostAnalysisByModelDto>();
        public List<CostAnalysisByDepartmentDto> DepartmentStatistics { get; set; } = new List<CostAnalysisByDepartmentDto>();
    }

    public class CostAnalysisByModelDto
    {
        public string PrinterModel { get; set; } = null!;
        public int PrinterCount { get; set; }
        public decimal AverageCostPerPage { get; set; }
        public decimal AverageEfficiencyScore { get; set; }
        public decimal TotalOperatingCost { get; set; }
    }

    public class CostAnalysisByDepartmentDto
    {
        public string DepartmentName { get; set; } = null!;
        public int PrinterCount { get; set; }
        public decimal AverageCostPerPage { get; set; }
        public decimal AverageEfficiencyScore { get; set; }
        public decimal TotalOperatingCost { get; set; }
    }
} 