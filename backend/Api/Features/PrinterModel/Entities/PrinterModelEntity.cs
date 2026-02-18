using Api.Entities;
using Api.Features.Printer.Entities;
using Api.Features.SparePart.Entities;

namespace Api.Features.PrinterModel.Entities
{
    public class PrinterModelEntity : BaseEntity
    {
        public string Brand { get; set; } = null!;
        public string Model { get; set; } = null!;
        public string? Description { get; set; }
        public int AverageLifetimePages { get; set; } // Ortalama ömür (sayfa)
        public decimal AverageTonerCost { get; set; } // Ortalama toner maliyeti
        public decimal AverageSparePartCost { get; set; } // Ortalama yedek parça maliyeti
        public decimal AverageFailureRate { get; set; } // Ortalama arıza oranı (yıllık)
        public decimal AverageMaintenanceCost { get; set; } // Ortalama bakım maliyeti
        public int AveragePagesPerMonth { get; set; } // Aylık ortalama sayfa
        public bool IsColor { get; set; } = false;
        public bool IsNetwork { get; set; } = true;
        public bool IsWireless { get; set; } = false;
        public string? TechnicalSpecs { get; set; } // JSON formatında teknik özellikler
        
        // Navigation Properties
        public virtual ICollection<PrinterEntity> Printers { get; set; } = new List<PrinterEntity>();
        public virtual ICollection<SparePartEntity> CompatibleSpareParts { get; set; } = new List<SparePartEntity>();
    }
} 