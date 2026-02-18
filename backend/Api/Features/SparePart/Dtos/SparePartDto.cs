namespace Api.Features.SparePart.Dtos
{
    public class SparePartDto
    {
        public int Id { get; set; }
        public string Name { get; set; } = null!;
        public string Brand { get; set; } = null!;
        public string Model { get; set; } = null!;
        public string PartNumber { get; set; } = null!;
        public int ForPrinterModelId { get; set; }
        public decimal UnitCost { get; set; }
        public int SupplierId { get; set; }
        public string Type { get; set; } = null!;
        public int ExpectedLifetime { get; set; }
        public int MinStockLevel { get; set; }
        public int CurrentStock { get; set; }
        public bool IsActive { get; set; }
        public string? Description { get; set; }
        public string? Notes { get; set; }
        public DateTime CreatedAt { get; set; }
        public DateTime UpdatedAt { get; set; }
        
        // Hesaplanmış alanlar
        public string ForPrinterModelName { get; set; } = null!;
        public string SupplierName { get; set; } = null!;
        public int UsageCount { get; set; }
        public decimal TotalSpent { get; set; }
        public bool IsLowStock { get; set; }
        public int DaysUntilStockout { get; set; }
    }

    public class CreateSparePartDto
    {
        public string Name { get; set; } = null!;
        public string Brand { get; set; } = null!;
        public string Model { get; set; } = null!;
        public string PartNumber { get; set; } = null!;
        public int ForPrinterModelId { get; set; }
        public decimal UnitCost { get; set; }
        public int SupplierId { get; set; }
        public string Type { get; set; } = null!;
        public int ExpectedLifetime { get; set; }
        public int MinStockLevel { get; set; }
        public int CurrentStock { get; set; }
        public string? Description { get; set; }
        public string? Notes { get; set; }
    }

    public class UpdateSparePartDto
    {
        public string? Name { get; set; }
        public string? Brand { get; set; }
        public string? Model { get; set; }
        public string? PartNumber { get; set; }
        public int? ForPrinterModelId { get; set; }
        public decimal? UnitCost { get; set; }
        public int? SupplierId { get; set; }
        public string? Type { get; set; }
        public int? ExpectedLifetime { get; set; }
        public int? MinStockLevel { get; set; }
        public int? CurrentStock { get; set; }
        public bool? IsActive { get; set; }
        public string? Description { get; set; }
        public string? Notes { get; set; }
    }

    public class SparePartStatisticsDto
    {
        public int TotalSpareParts { get; set; }
        public int ActiveSpareParts { get; set; }
        public int LowStockItems { get; set; }
        public int OutOfStockItems { get; set; }
        public decimal TotalInventoryValue { get; set; }
        public List<SparePartTypeStatisticsDto> TypeStatistics { get; set; } = new List<SparePartTypeStatisticsDto>();
        public List<SparePartUsageStatisticsDto> UsageStatistics { get; set; } = new List<SparePartUsageStatisticsDto>();
    }

    public class SparePartTypeStatisticsDto
    {
        public string Type { get; set; } = null!;
        public int Count { get; set; }
        public decimal TotalValue { get; set; }
        public int TotalUsage { get; set; }
        public decimal AverageCost { get; set; }
    }

    public class SparePartUsageStatisticsDto
    {
        public int Id { get; set; }
        public string Name { get; set; } = null!;
        public string Type { get; set; } = null!;
        public int UsageCount { get; set; }
        public decimal TotalSpent { get; set; }
        public decimal AverageLifetime { get; set; }
        public int CurrentStock { get; set; }
        public bool IsLowStock { get; set; }
    }
} 