namespace Api.Features.Maintenance.Dtos
{
    public class MaintenanceDto
    {
        public int Id { get; set; }
        public int PrinterId { get; set; }
        public string Type { get; set; } = null!;
        public string Description { get; set; } = null!;
        public DateTime MaintenanceDate { get; set; }
        public decimal Cost { get; set; }
        public string? Technician { get; set; }
        public string? Company { get; set; }
        public string Status { get; set; } = null!;
        public DateTime? NextMaintenanceDate { get; set; }
        public string? Notes { get; set; }
        public DateTime CreatedAt { get; set; }
        public DateTime UpdatedAt { get; set; }
        
        // Hesaplanmış alanlar
        public string? PrinterModel { get; set; }
        public string? PrinterBrand { get; set; }
        public string? PrinterSerialNumber { get; set; }
        public int DaysSinceMaintenance { get; set; }
        public bool IsOverdue { get; set; }
        
        // Yazıcı bilgileri
        public string? SerialNumber { get; set; }
        public string? PrinterModelBrand { get; set; }
        public string? PrinterModelModel { get; set; }
        public int? TotalPagesPrinted { get; set; }
        public DateTime? LastMaintenanceDate { get; set; }
        public bool? PrinterModelIsColor { get; set; }
        public bool? PrinterModelIsNetwork { get; set; }
        public bool? PrinterModelIsWireless { get; set; }
        public string? PrinterModelDescription { get; set; }
    }

    public class CreateMaintenanceDto
    {
        public int PrinterId { get; set; }
        public string Type { get; set; } = null!;
        public string Description { get; set; } = null!;
        public DateTime MaintenanceDate { get; set; }
        public decimal Cost { get; set; }
        public string? Technician { get; set; }
        public string? Company { get; set; }
        public string Status { get; set; } = "Scheduled";
        public DateTime? NextMaintenanceDate { get; set; }
        public string? Notes { get; set; }
    }

    public class UpdateMaintenanceDto
    {
        public string? Type { get; set; }
        public string? Description { get; set; }
        public DateTime? MaintenanceDate { get; set; }
        public decimal? Cost { get; set; }
        public string? Technician { get; set; }
        public string? Company { get; set; }
        public string? Status { get; set; }
        public DateTime? NextMaintenanceDate { get; set; }
        public string? Notes { get; set; }
    }

    public class MaintenanceStatisticsDto
    {
        public int TotalMaintenance { get; set; }
        public int CompletedMaintenance { get; set; }
        public int ScheduledMaintenance { get; set; }
        public int OverdueMaintenance { get; set; }
        public decimal TotalCost { get; set; }
        public decimal AverageCost { get; set; }
        public List<MaintenanceTypeStatisticsDto> TypeStatistics { get; set; } = new List<MaintenanceTypeStatisticsDto>();
        public List<MaintenanceTechnicianStatisticsDto> TechnicianStatistics { get; set; } = new List<MaintenanceTechnicianStatisticsDto>();
    }

    public class MaintenanceTypeStatisticsDto
    {
        public string Type { get; set; } = null!;
        public int Count { get; set; }
        public decimal TotalCost { get; set; }
        public decimal AverageCost { get; set; }
    }

    public class MaintenanceTechnicianStatisticsDto
    {
        public string Technician { get; set; } = null!;
        public int Count { get; set; }
        public decimal TotalCost { get; set; }
        public decimal AverageCost { get; set; }
    }
} 