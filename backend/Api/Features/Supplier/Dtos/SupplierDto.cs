using Api.Features.TonerUsage.Dtos;
using Api.Features.SparePart.Dtos;
using Api.Features.Printer.Dtos;

namespace Api.Features.Supplier.Dtos
{
    public class SupplierDto
    {
        public int Id { get; set; }
        public string Name { get; set; } = null!;
        public string? ContactPerson { get; set; }
        public string? Address { get; set; }
        public string? Email { get; set; }
        public string? Phone { get; set; }
        public string? Website { get; set; }
        public string Type { get; set; } = null!;
        public bool IsActive { get; set; }
        public string? TaxNumber { get; set; }
        public string? Notes { get; set; }
        public DateTime CreatedAt { get; set; }
        public DateTime UpdatedAt { get; set; }
        
        // Hesaplanmış alanlar
        public int PrinterCount { get; set; }
        public int SparePartCount { get; set; }
        public int TonerUsageCount { get; set; }
        public decimal TotalSpent { get; set; }
        public List<TonerUsageDto> TonerUsages { get; set; } = new();
        public List<SparePartDto> SpareParts { get; set; } = new();
        public List<PrinterDto> Printers { get; set; } = new();
    }

    public class CreateSupplierDto
    {
        public string Name { get; set; } = null!;
        public string? ContactPerson { get; set; }
        public string? Address { get; set; }
        public string? Email { get; set; }
        public string? Phone { get; set; }
        public string? Website { get; set; }
        public string Type { get; set; } = null!;
        public string? TaxNumber { get; set; }
        public string? Notes { get; set; }
    }

    public class UpdateSupplierDto
    {
        public string? Name { get; set; }
        public string? ContactPerson { get; set; }
        public string? Address { get; set; }
        public string? Email { get; set; }
        public string? Phone { get; set; }
        public string? Website { get; set; }
        public string? Type { get; set; }
        public bool? IsActive { get; set; }
        public string? TaxNumber { get; set; }
        public string? Notes { get; set; }
    }

    public class SupplierStatisticsDto
    {
        public int TotalSuppliers { get; set; }
        public int ActiveSuppliers { get; set; }
        public decimal TotalSpent { get; set; }
        public List<SupplierTypeStatisticsDto> TypeStatistics { get; set; } = new List<SupplierTypeStatisticsDto>();
        public List<SupplierPerformanceDto> TopSuppliers { get; set; } = new List<SupplierPerformanceDto>();
    }

    public class SupplierTypeStatisticsDto
    {
        public string Type { get; set; } = null!;
        public int Count { get; set; }
        public decimal TotalSpent { get; set; }
        public int TotalItems { get; set; }
    }

    public class SupplierPerformanceDto
    {
        public int Id { get; set; }
        public string Name { get; set; } = null!;
        public string Type { get; set; } = null!;
        public decimal TotalSpent { get; set; }
        public int ItemCount { get; set; }
        public decimal AverageCost { get; set; }
        public int OrderCount { get; set; }
    }
} 