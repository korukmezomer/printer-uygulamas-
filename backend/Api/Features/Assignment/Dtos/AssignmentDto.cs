namespace Api.Features.Assignment.Dtos
{
    public class AssignmentDto
    {
        public int Id { get; set; }
        public int PrinterId { get; set; }
        public int? UserId { get; set; }
        public int? DepartmentId { get; set; }
        public DateTime StartDate { get; set; }
        public DateTime? EndDate { get; set; }
        public string Type { get; set; } = null!;
        public string Status { get; set; } = null!;
        public string? AssignedBy { get; set; }
        public string? Reason { get; set; }
        public string? Notes { get; set; }
        public DateTime? CreatedAt { get; set; }
        public DateTime? UpdatedAt { get; set; }
        // Hesaplanmış alanlar
        public string? PrinterModel { get; set; }
        public string? UserName { get; set; }
        public string? DepartmentName { get; set; }
        public int AssignmentDurationDays { get; set; }
        public bool IsActive { get; set; }
        
        // Yazıcı bilgileri
        public string? SerialNumber { get; set; }
        public string? PrinterModelBrand { get; set; }
        public string? PrinterModelModel { get; set; }
        public int? TotalPagesPrinted { get; set; }
        public DateTime? PurchaseDate { get; set; }
        public decimal? PurchasePrice { get; set; }
        public bool? PrinterModelIsColor { get; set; }
        public bool? PrinterModelIsNetwork { get; set; }
        public bool? PrinterModelIsWireless { get; set; }
        public string? PrinterModelDescription { get; set; }
    }

    public class CreateAssignmentDto
    {
        public int PrinterId { get; set; }
        public int? UserId { get; set; }
        public int? DepartmentId { get; set; }
        public DateTime StartDate { get; set; }
        public string Type { get; set; } = null!;
        public string? AssignedBy { get; set; }
        public string? Reason { get; set; }
        public string? Notes { get; set; }
    }

    public class UpdateAssignmentDto
    {
        public int? PrinterId { get; set; }
        public int? UserId { get; set; }
        public int? DepartmentId { get; set; }
        public DateTime? StartDate { get; set; }
        public DateTime? EndDate { get; set; }
        public string? Type { get; set; }
        public string? Status { get; set; }
        public string? AssignedBy { get; set; }
        public string? Reason { get; set; }
        public string? Notes { get; set; }
    }

    public class AssignmentStatisticsDto
    {
        public int TotalAssignments { get; set; }
        public int ActiveAssignments { get; set; }
        public int EndedAssignments { get; set; }
        public int UserAssignments { get; set; }
        public int DepartmentAssignments { get; set; }
        public int TemporaryAssignments { get; set; }
        public List<AssignmentTypeStatisticsDto> TypeStatistics { get; set; } = new List<AssignmentTypeStatisticsDto>();
        public List<AssignmentStatusStatisticsDto> StatusStatistics { get; set; } = new List<AssignmentStatusStatisticsDto>();
    }

    public class AssignmentTypeStatisticsDto
    {
        public string Type { get; set; } = null!;
        public int Count { get; set; }
        public int ActiveCount { get; set; }
        public int EndedCount { get; set; }
    }

    public class AssignmentStatusStatisticsDto
    {
        public string Status { get; set; } = null!;
        public int Count { get; set; }
    }
} 