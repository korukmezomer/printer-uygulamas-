using Api.Entities;
using Api.Features.Printer.Entities;

namespace Api.Features.TonerUsage.Entities
{
    public class TonerUsageEntity : BaseEntity
    {
        public int PrinterId { get; set; }
        public string TonerModel { get; set; } = null!;
        public string TonerBrand { get; set; } = null!;
        public int PagesPrinted { get; set; }
        public DateTime InstallationDate { get; set; }
        public DateTime? ReplacementDate { get; set; }
        public decimal TonerCost { get; set; }
        public int ExpectedPages { get; set; } // Toner'ın beklenen sayfa sayısı
        public TonerStatus Status { get; set; } = TonerStatus.InUse;
        
        // Navigation Property
        public virtual PrinterEntity Printer { get; set; } = null!;
    }

    public enum TonerStatus
    {
        InUse,
        Empty,
        Replaced
    }
} 