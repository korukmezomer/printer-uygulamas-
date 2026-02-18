using Api.Entities;
using Api.Features.Printer.Entities;
using Api.Features.Assignment.Entities;

namespace Api.Features.Department.Entities
{
    public class DepartmentEntity : BaseEntity
    {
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
        
        // Navigation Properties
        public virtual ICollection<PrinterEntity> Printers { get; set; } = new List<PrinterEntity>();
        public virtual ICollection<AssignmentEntity> Assignments { get; set; } = new List<AssignmentEntity>();
    }
} 