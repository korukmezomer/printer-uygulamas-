using Api.Entities;
using Api.Features.Printer.Entities;
using Api.Features.User.Entities;
using Api.Features.Department.Entities;

namespace Api.Features.Assignment.Entities
{
    public class AssignmentEntity : BaseEntity
    {
        public int PrinterId { get; set; }
        public int? UserId { get; set; }
        public int? DepartmentId { get; set; }
        public DateTime StartDate { get; set; }
        public DateTime? EndDate { get; set; }
        public AssignmentType Type { get; set; }
        public AssignmentStatus Status { get; set; } = AssignmentStatus.Active;
        public string? AssignedBy { get; set; }
        public string? Reason { get; set; }
        public string? Notes { get; set; }
        
        // Navigation Properties
        public virtual PrinterEntity Printer { get; set; } = null!;
        public virtual UserEntity? User { get; set; }
        public virtual DepartmentEntity? Department { get; set; }
    }

    public enum AssignmentType
    {
        User,
        Department,
        Temporary
    }

    public enum AssignmentStatus
    {
        Active,
        Inactive,
        Transferred,
        Returned
    }
} 