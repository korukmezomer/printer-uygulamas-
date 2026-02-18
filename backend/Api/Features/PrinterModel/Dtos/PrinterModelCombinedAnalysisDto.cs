namespace Api.Features.PrinterModel.Dtos
{
    public class PrinterModelCombinedAnalysisDto
    {
        public int Id { get; set; }
        public string Brand { get; set; } = string.Empty;
        public string Model { get; set; } = string.Empty;
        public int PrinterCount { get; set; }
        
        // Toner Usage Data (from TonerUsage table)
        public decimal TotalTonerCost { get; set; }
        public int TotalTonerPages { get; set; }
        public decimal AverageTonerCostPerPage { get; set; }
        public int TonerUsageCount { get; set; }
        
        // Spare Part Usage Data (from SparePartUsage table)
        public decimal TotalSparePartCost { get; set; }
        public int TotalSparePartPages { get; set; }
        public decimal AverageSparePartCostPerPage { get; set; }
        public int SparePartUsageCount { get; set; }
        
        // Maintenance Data (from Maintenance table)
        public decimal TotalMaintenanceCost { get; set; }
        public int TotalMaintenancePages { get; set; }
        public decimal AverageMaintenanceCostPerPage { get; set; }
        public int MaintenanceCount { get; set; }
        
        // Failure Data (from Failure table)
        public int TotalFailures { get; set; }
        public decimal AverageFailureRate { get; set; }
        public decimal ReliabilityScore { get; set; }
        
        // Cost Analysis Data (from CostAnalysis table)
        public decimal TotalPurchaseCost { get; set; }
        public decimal TotalOperatingCost { get; set; }
        public decimal CostPerPage { get; set; }
        public decimal CostPerMonth { get; set; }
        public decimal CostPerYear { get; set; }
        public decimal EfficiencyScore { get; set; }
        
        // Combined Metrics
        public decimal TotalCostPerPage { get; set; }
        public decimal CostEfficiencyScore { get; set; }
        public int AveragePagesPerMonth { get; set; }
        public int AverageLifetimePages { get; set; }
        
        // Data Source Information
        public string DataSource { get; set; } = "Combined from TonerUsage, SparePartUsage, Maintenance, Failure, and CostAnalysis tables";
        public DateTime LastUpdated { get; set; }
        
        // Monthly Breakdown
        public List<MonthlyCostData> MonthlyCosts { get; set; } = new List<MonthlyCostData>();
    }
} 