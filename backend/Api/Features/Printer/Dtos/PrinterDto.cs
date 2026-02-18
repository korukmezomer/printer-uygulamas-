namespace Api.Features.Printer.Dtos
{
    public class PrinterDto
    {
        public int Id { get; set; }
        public string SerialNumber { get; set; } = null!;
        public string DepartmentOrRoom { get; set; } = null!;
        public int Quantity { get; set; } = 1;
        public string Status { get; set; } = null!;
        public DateTime PurchaseDate { get; set; }
        public decimal PurchasePrice { get; set; }
        public int TotalPagesPrinted { get; set; } = 0;
        public DateTime LastMaintenanceDate { get; set; }
        public string? Notes { get; set; }
        public int? PrinterModelId { get; set; }
        public int? SupplierId { get; set; }
        public int? DepartmentId { get; set; }
        
        // Navigation properties
        public string? PrinterModelBrand { get; set; }
        public string? PrinterModelModel { get; set; }
        
        // Printer Model Details
        public int? PrinterModelAverageLifetimePages { get; set; }
        public decimal? PrinterModelAverageTonerCost { get; set; }
        public decimal? PrinterModelAverageSparePartCost { get; set; }
        public decimal? PrinterModelAverageFailureRate { get; set; }
        public decimal? PrinterModelAverageMaintenanceCost { get; set; }
        public int? PrinterModelAveragePagesPerMonth { get; set; }
        public bool? PrinterModelIsColor { get; set; }
        public bool? PrinterModelIsNetwork { get; set; }
        public bool? PrinterModelIsWireless { get; set; }
        public string? PrinterModelTechnicalSpecs { get; set; }
        
        // Hesaplanmış alanlar
        public decimal TotalTonerCost { get; set; }
        public decimal TotalMaintenanceCost { get; set; }
        public decimal CostPerPage { get; set; }
        public int TotalTonerUsages { get; set; }
        public int TotalMaintenances { get; set; }
    }

    public class CreatePrinterDto
    {
        public string SerialNumber { get; set; } = null!;
        public string DepartmentOrRoom { get; set; } = null!;
        public int Quantity { get; set; } = 1;
        public DateTime PurchaseDate { get; set; }
        public decimal PurchasePrice { get; set; }
        public string? Notes { get; set; }
        public int? PrinterModelId { get; set; }
        public int? SupplierId { get; set; }
        public int? DepartmentId { get; set; }
    }

    public class UpdatePrinterDto
    {
        public string? SerialNumber { get; set; }
        public string? DepartmentOrRoom { get; set; }
        public int? Quantity { get; set; }
        public string? Status { get; set; }
        public DateTime? PurchaseDate { get; set; }
        public decimal? PurchasePrice { get; set; }
        public int? TotalPagesPrinted { get; set; }
        public DateTime? LastMaintenanceDate { get; set; }
        public string? Notes { get; set; }
        public int? PrinterModelId { get; set; }
        public int? SupplierId { get; set; }
        public int? DepartmentId { get; set; }
    }

    public class PrinterStatisticsDto
    {
        public int TotalPrinters { get; set; }
        public int ActivePrinters { get; set; }
        public int UnderMaintenancePrinters { get; set; }
        public int RetiredPrinters { get; set; }
        public decimal TotalPurchaseCost { get; set; }
        public decimal TotalTonerCost { get; set; }
        public decimal TotalMaintenanceCost { get; set; }
        public decimal TotalOperatingCost { get; set; }
        public int TotalPagesPrinted { get; set; }
        public decimal AverageCostPerPage { get; set; }
        public List<PrinterModelStatisticsDto> ModelStatistics { get; set; } = new List<PrinterModelStatisticsDto>();
        public List<DepartmentStatisticsDto> DepartmentStatistics { get; set; } = new List<DepartmentStatisticsDto>();
    }

    public class PrinterModelStatisticsDto
    {
        public string Model { get; set; } = null!;
        public string Brand { get; set; } = null!;
        public int Count { get; set; }
        public decimal TotalCost { get; set; }
        public decimal CostPerPage { get; set; }
        public int TotalPages { get; set; }
    }

    public class DepartmentStatisticsDto
    {
        public string Department { get; set; } = null!;
        public int PrinterCount { get; set; }
        public decimal TotalCost { get; set; }
        public int TotalPages { get; set; }
        public decimal CostPerPage { get; set; }
    }
} 