using Api.Entities;
using Api.Features.Printer.Entities;

namespace Api.Features.CostAnalysis.Entities
{
    public class CostAnalysisEntity : BaseEntity
    {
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
        public decimal AmortizationCost { get; set; } // Amortisman maliyeti
        public decimal EfficiencyScore { get; set; } // Verimlilik skoru (0-100)
        public string? AnalysisNotes { get; set; }
        public string? Recommendations { get; set; }
        
        // Navigation Properties
        public virtual PrinterEntity Printer { get; set; } = null!;
    }
} 