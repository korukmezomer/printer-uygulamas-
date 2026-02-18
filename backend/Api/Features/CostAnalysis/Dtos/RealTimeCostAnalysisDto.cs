namespace Api.Features.CostAnalysis.Dtos
{
    public class RealTimeCostAnalysisDto
    {
        public int PrinterId { get; set; }
        public string PrinterSerialNumber { get; set; } = string.Empty;
        public string PrinterModel { get; set; } = string.Empty;
        public string DepartmentOrRoom { get; set; } = string.Empty;
        public string Status { get; set; } = string.Empty;
        
        // Real Usage Data
        public decimal TotalTonerCost { get; set; }
        public decimal TotalSparePartCost { get; set; }
        public decimal TotalMaintenanceCost { get; set; }
        public decimal TotalRepairCost { get; set; }
        public decimal TotalOperatingCost { get; set; }
        
        // Page Data
        public int TotalPagesPrinted { get; set; }
        public int TonerUsageCount { get; set; }
        public int SparePartUsageCount { get; set; }
        public int MaintenanceCount { get; set; }
        public int FailureCount { get; set; }
        
        // Calculated Metrics
        public decimal CostPerPage { get; set; }
        public decimal CostPerMonth { get; set; }
        public decimal CostPerYear { get; set; }
        public int MonthsInService { get; set; }
        public decimal EfficiencyScore { get; set; }
        
        // Additional Metrics
        public decimal AverageTonerCostPerPage { get; set; }
        public decimal AverageSparePartCostPerPage { get; set; }
        public decimal AverageMaintenanceCostPerPage { get; set; }
        public decimal AverageFailureRate { get; set; }
        public decimal ReliabilityScore { get; set; }
        
        // Data Source Info
        public string DataSource { get; set; } = "Real-time from usage data";
        public DateTime LastUpdated { get; set; }
        public bool HasRealData { get; set; }
    }
} 