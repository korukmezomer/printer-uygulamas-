using Api.Entities;
using Api.Features.PrinterModel.Entities;
using Api.Features.Supplier.Entities;
using Api.Features.SparePartUsage.Entities;

namespace Api.Features.SparePart.Entities
{
    public class SparePartEntity : BaseEntity
    {
        public string Name { get; set; } = null!;
        public string Brand { get; set; } = null!;
        public string Model { get; set; } = null!;
        public string PartNumber { get; set; } = null!;
        public int ForPrinterModelId { get; set; }
        public decimal UnitCost { get; set; }
        public int SupplierId { get; set; }
        public SparePartType Type { get; set; }
        public int ExpectedLifetime { get; set; } // Beklenen ömür (ay)
        public int MinStockLevel { get; set; } = 0; // Minimum stok seviyesi
        public int CurrentStock { get; set; } = 0; // Mevcut stok
        public string? Description { get; set; }
        public string? Notes { get; set; }
        
        // Navigation Properties
        public virtual PrinterModelEntity ForPrinterModel { get; set; } = null!;
        public virtual SupplierEntity Supplier { get; set; } = null!;
        public virtual ICollection<SparePartUsageEntity> Usages { get; set; } = new List<SparePartUsageEntity>();
    }

    public enum SparePartType
    {
        Drum,
        Fuser,
        TransferBelt,
        PickupRoller,
        SeparationPad,
        PaperTray,
        Display,
        PowerSupply,
        MainBoard,
        Other
    }
} 