using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Api.Migrations
{
    /// <inheritdoc />
    public partial class SeedBattalgaziLocations : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            // Seed Battalgazi Belediyesi Locations
            migrationBuilder.InsertData(
                table: "Locations",
                columns: new[] { "Id", "Name", "Description", "CreatedAt", "IsActive" },
                values: new object[,]
                {
                    { 1, "Başkanlık", "Battalgazi Belediyesi Başkanlığı", DateTime.UtcNow, true },
                    { 2, "Genel Sekreterlik", "Battalgazi Belediyesi Genel Sekreterliği", DateTime.UtcNow, true },
                    { 3, "Mali Hizmetler Müdürlüğü", "Battalgazi Belediyesi Mali Hizmetler Müdürlüğü", DateTime.UtcNow, true },
                    { 4, "İnsan Kaynakları ve Eğitim Müdürlüğü", "Battalgazi Belediyesi İnsan Kaynakları ve Eğitim Müdürlüğü", DateTime.UtcNow, true },
                    { 5, "Fen İşleri Müdürlüğü", "Battalgazi Belediyesi Fen İşleri Müdürlüğü", DateTime.UtcNow, true },
                    { 6, "İmar ve Şehircilik Müdürlüğü", "Battalgazi Belediyesi İmar ve Şehircilik Müdürlüğü", DateTime.UtcNow, true },
                    { 7, "Çevre Koruma ve Kontrol Müdürlüğü", "Battalgazi Belediyesi Çevre Koruma ve Kontrol Müdürlüğü", DateTime.UtcNow, true },
                    { 8, "Kültür ve Sosyal İşler Müdürlüğü", "Battalgazi Belediyesi Kültür ve Sosyal İşler Müdürlüğü", DateTime.UtcNow, true },
                    { 9, "Sosyal Yardım İşleri Müdürlüğü", "Battalgazi Belediyesi Sosyal Yardım İşleri Müdürlüğü", DateTime.UtcNow, true },
                    { 10, "Bilgi İşlem Müdürlüğü", "Battalgazi Belediyesi Bilgi İşlem Müdürlüğü", DateTime.UtcNow, true },
                    { 11, "Zabıta Müdürlüğü", "Battalgazi Belediyesi Zabıta Müdürlüğü", DateTime.UtcNow, true },
                    { 12, "İtfaiye Müdürlüğü", "Battalgazi Belediyesi İtfaiye Müdürlüğü", DateTime.UtcNow, true },
                    { 13, "Temizlik İşleri Müdürlüğü", "Battalgazi Belediyesi Temizlik İşleri Müdürlüğü", DateTime.UtcNow, true },
                    { 14, "Park ve Bahçeler Müdürlüğü", "Battalgazi Belediyesi Park ve Bahçeler Müdürlüğü", DateTime.UtcNow, true },
                    { 15, "Basın Yayın ve Halkla İlişkiler Müdürlüğü", "Battalgazi Belediyesi Basın Yayın ve Halkla İlişkiler Müdürlüğü", DateTime.UtcNow, true },
                    { 16, "Meclis Hizmetleri Müdürlüğü", "Battalgazi Belediyesi Meclis Hizmetleri Müdürlüğü", DateTime.UtcNow, true },
                    { 17, "Hukuk İşleri Müdürlüğü", "Battalgazi Belediyesi Hukuk İşleri Müdürlüğü", DateTime.UtcNow, true },
                    { 18, "Destek Hizmetleri Müdürlüğü", "Battalgazi Belediyesi Destek Hizmetleri Müdürlüğü", DateTime.UtcNow, true },
                    { 19, "Strateji Geliştirme Müdürlüğü", "Battalgazi Belediyesi Strateji Geliştirme Müdürlüğü", DateTime.UtcNow, true },
                    { 20, "Özel Kalem Müdürlüğü", "Battalgazi Belediyesi Özel Kalem Müdürlüğü", DateTime.UtcNow, true }
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            // Remove seeded Battalgazi Belediyesi Locations
            migrationBuilder.DeleteData(
                table: "Locations",
                keyColumn: "Id",
                keyValues: new object[] { 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20 });
        }
    }
}
