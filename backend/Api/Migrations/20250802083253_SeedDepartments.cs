using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Api.Migrations
{
    /// <inheritdoc />
    public partial class SeedDepartments : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            // Seed Departments
            migrationBuilder.InsertData(
                table: "Departments",
                columns: new[] { "Id", "Name", "Description", "Manager", "ContactNumber", "Email", "Location", "CreatedAt", "UpdatedAt", "IsActive" },
                values: new object[,]
                {
                    { 1, "Bilgi İşlem Müdürlüğü", "Bilgi İşlem ve Teknoloji Hizmetleri", "Mehmet Kaya", "0212 555 0101", "bilgiislem@battalgazi.bel.tr", "Ana Bina 2. Kat", DateTime.UtcNow, DateTime.UtcNow, true },
                    { 2, "Mali Hizmetler Müdürlüğü", "Mali İşler ve Bütçe Yönetimi", "Fatma Demir", "0212 555 0102", "malihizmetler@battalgazi.bel.tr", "Ana Bina 1. Kat", DateTime.UtcNow, DateTime.UtcNow, true },
                    { 3, "İnsan Kaynakları Müdürlüğü", "Personel ve İnsan Kaynakları Yönetimi", "Ahmet Yılmaz", "0212 555 0103", "ik@battalgazi.bel.tr", "Ana Bina 3. Kat", DateTime.UtcNow, DateTime.UtcNow, true },
                    { 4, "Fen İşleri Müdürlüğü", "Teknik İşler ve Altyapı Hizmetleri", "Ayşe Özkan", "0212 555 0104", "fenisleri@battalgazi.bel.tr", "Teknik Bina", DateTime.UtcNow, DateTime.UtcNow, true },
                    { 5, "İmar ve Şehircilik Müdürlüğü", "İmar Planlama ve Şehircilik Hizmetleri", "Ali Veli", "0212 555 0105", "imar@battalgazi.bel.tr", "Planlama Binası", DateTime.UtcNow, DateTime.UtcNow, true }
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            // Remove seeded Departments
            migrationBuilder.DeleteData(
                table: "Departments",
                keyColumn: "Id",
                keyValues: new object[] { 1, 2, 3, 4, 5 });
        }
    }
}
