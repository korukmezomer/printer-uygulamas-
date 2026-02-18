using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Api.Migrations
{
    /// <inheritdoc />
    public partial class AddPrinterModelData : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Brand",
                table: "Printers");

            migrationBuilder.DropColumn(
                name: "Model",
                table: "Printers");

            // Printer model verilerini ekle
            migrationBuilder.InsertData(
                table: "PrinterModels",
                columns: new[] { "Brand", "Model", "Description", "AverageLifetimePages", "AverageTonerCost", "AverageSparePartCost", "AverageFailureRate", "AverageMaintenanceCost", "AveragePagesPerMonth", "IsColor", "IsNetwork", "IsWireless", "TechnicalSpecs", "CreatedAt", "UpdatedAt", "IsActive" },
                values: new object[,]
                {
                    { "HP", "LaserJet Pro M404n", "Monokrom lazer yazıcı", 50000, 150.00m, 200.00m, 0.05m, 300.00m, 2000, false, true, false, "A4, 600x600 dpi, 38 ppm", DateTime.UtcNow, DateTime.UtcNow, true },
                    { "HP", "LaserJet Pro MFP M428fdw", "Monokrom lazer çok fonksiyonlu yazıcı", 60000, 180.00m, 250.00m, 0.04m, 350.00m, 2500, false, true, true, "A4, 600x600 dpi, 35 ppm, Tarayıcı, Faks", DateTime.UtcNow, DateTime.UtcNow, true },
                    { "Canon", "imageRUNNER 2630", "Monokrom lazer yazıcı", 80000, 120.00m, 180.00m, 0.03m, 280.00m, 3000, false, true, false, "A4, 600x600 dpi, 30 ppm", DateTime.UtcNow, DateTime.UtcNow, true },
                    { "Canon", "imageRUNNER 2630i", "Monokrom lazer çok fonksiyonlu yazıcı", 90000, 140.00m, 220.00m, 0.03m, 320.00m, 3500, false, true, true, "A4, 600x600 dpi, 30 ppm, Tarayıcı", DateTime.UtcNow, DateTime.UtcNow, true },
                    { "Epson", "WorkForce Pro WF-3720", "Renkli mürekkep püskürtmeli yazıcı", 30000, 80.00m, 100.00m, 0.08m, 150.00m, 1000, true, true, true, "A4, 5760x1440 dpi, 15 ppm renkli", DateTime.UtcNow, DateTime.UtcNow, true },
                    { "Epson", "WorkForce Pro WF-4740", "Renkli mürekkep püskürtmeli çok fonksiyonlu yazıcı", 35000, 90.00m, 120.00m, 0.07m, 180.00m, 1200, true, true, true, "A4, 5760x1440 dpi, 20 ppm renkli, Tarayıcı", DateTime.UtcNow, DateTime.UtcNow, true },
                    { "Brother", "HL-L2350DW", "Monokrom lazer yazıcı", 40000, 100.00m, 150.00m, 0.06m, 200.00m, 1500, false, true, true, "A4, 600x600 dpi, 32 ppm", DateTime.UtcNow, DateTime.UtcNow, true },
                    { "Brother", "MFC-L2710DW", "Monokrom lazer çok fonksiyonlu yazıcı", 45000, 120.00m, 180.00m, 0.05m, 250.00m, 1800, false, true, true, "A4, 600x600 dpi, 32 ppm, Tarayıcı, Faks", DateTime.UtcNow, DateTime.UtcNow, true },
                    { "Samsung", "Xpress M2020W", "Monokrom lazer yazıcı", 35000, 90.00m, 130.00m, 0.07m, 180.00m, 1200, false, true, true, "A4, 1200x1200 dpi, 20 ppm", DateTime.UtcNow, DateTime.UtcNow, true },
                    { "Samsung", "Xpress M2070W", "Monokrom lazer çok fonksiyonlu yazıcı", 40000, 110.00m, 160.00m, 0.06m, 220.00m, 1500, false, true, true, "A4, 1200x1200 dpi, 20 ppm, Tarayıcı", DateTime.UtcNow, DateTime.UtcNow, true }
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            // Printer model verilerini sil
            migrationBuilder.DeleteData(
                table: "PrinterModels",
                keyColumn: "Brand",
                keyValues: new object[] { "HP", "Canon", "Epson", "Brother", "Samsung" });

            migrationBuilder.AddColumn<string>(
                name: "Brand",
                table: "Printers",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "Model",
                table: "Printers",
                type: "text",
                nullable: false,
                defaultValue: "");
        }
    }
}
