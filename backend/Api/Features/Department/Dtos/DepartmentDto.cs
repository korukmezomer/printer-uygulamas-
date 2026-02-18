namespace Api.Features.Department.Dtos
{
    public class DepartmentDto
    {
        public int Id { get; set; }
        public string Name { get; set; } = null!;
        public string? Description { get; set; }
        public string? Manager { get; set; }
        public string? ContactNumber { get; set; }
        public string? Email { get; set; }
        
        // Location özellikleri
        public string? Building { get; set; }
        public string? Floor { get; set; }
        public string? Room { get; set; }
        public string? ContactPerson { get; set; }
        public string? ContactPhone { get; set; }
        public string? ContactEmail { get; set; }
        public string? Notes { get; set; }
        
        public bool IsActive { get; set; } = true;
        public DateTime CreatedAt { get; set; }
        public DateTime UpdatedAt { get; set; }
    }
} 