namespace Api.Features.PrinterModel.Dtos
{
    public class PrinterModelCostAnalysisDto
    {
        public int Id { get; set; }
        public string Brand { get; set; } = string.Empty;
        public string Model { get; set; } = string.Empty;
        public int PrinterCount { get; set; }
        
        // Toner Cost Analysis
        public decimal TotalTonerCost { get; set; }
        public int TotalTonerPages { get; set; }
        public decimal AverageTonerCostPerPage { get; set; }
        public int TonerUsageCount { get; set; }
        
        // Spare Part Cost Analysis
        public decimal TotalSparePartCost { get; set; }
        public int TotalSparePartPages { get; set; }
        public decimal AverageSparePartCostPerPage { get; set; }
        public int SparePartUsageCount { get; set; }
        
        // Maintenance Cost Analysis
        public decimal TotalMaintenanceCost { get; set; }
        public int TotalMaintenancePages { get; set; }
        public decimal AverageMaintenanceCostPerPage { get; set; }
        public int MaintenanceCount { get; set; }
        
        // Failure Analysis
        public int TotalFailures { get; set; }
        public decimal AverageFailureRate { get; set; }
        public decimal ReliabilityScore { get; set; }
        
        // Overall Metrics
        public decimal TotalCostPerPage { get; set; }
        public decimal CostEfficiencyScore { get; set; }
        public int AveragePagesPerMonth { get; set; }
        public int AverageLifetimePages { get; set; }
        
        // Monthly Breakdown (Last 12 months)
        public List<MonthlyCostData> MonthlyCosts { get; set; } = new List<MonthlyCostData>();
    }
    
    public class MonthlyCostData
    {
        public string Month { get; set; } = string.Empty;
        public decimal TonerCost { get; set; }
        public decimal SparePartCost { get; set; }
        public decimal MaintenanceCost { get; set; }
        public int PagesPrinted { get; set; }
        public decimal TotalCost { get; set; }
        public decimal CostPerPage { get; set; }
    }
} 