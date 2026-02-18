using Api.Entities;
using Api.Features.Printer.Entities;
using Api.Features.SparePart.Entities;
using Api.Features.TonerUsage.Entities;

namespace Api.Features.Supplier.Entities
{
    public class SupplierEntity : BaseEntity
    {
        public string Name { get; set; } = null!;
        public string? ContactPerson { get; set; }
        public string? Address { get; set; }
        public string? Email { get; set; }
        public string? Phone { get; set; }
        public string? Website { get; set; }
        public SupplierType Type { get; set; }
        public string? TaxNumber { get; set; }
        public string? Notes { get; set; }
        
        // Navigation Properties
        public virtual ICollection<PrinterEntity> Printers { get; set; } = new List<PrinterEntity>();
        public virtual ICollection<SparePartEntity> SpareParts { get; set; } = new List<SparePartEntity>();
        public virtual ICollection<TonerUsageEntity> TonerUsages { get; set; } = new List<TonerUsageEntity>();
    }

    public enum SupplierType
    {
        Printer,
        Toner,
        SparePart,
        Maintenance,
        All
    }
} 