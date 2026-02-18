using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Api.Migrations
{
    /// <inheritdoc />
    public partial class AddDepartmentOrRoomToPrinter : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Printers_Locations_PhysicalLocationId",
                table: "Printers");

            migrationBuilder.DropIndex(
                name: "IX_Printers_PhysicalLocationId",
                table: "Printers");

            migrationBuilder.DropColumn(
                name: "PhysicalLocationId",
                table: "Printers");

            migrationBuilder.RenameColumn(
                name: "Location",
                table: "Printers",
                newName: "DepartmentOrRoom");

            migrationBuilder.CreateIndex(
                name: "IX_Printers_LocationId",
                table: "Printers",
                column: "LocationId");

            migrationBuilder.AddForeignKey(
                name: "FK_Printers_Locations_LocationId",
                table: "Printers",
                column: "LocationId",
                principalTable: "Locations",
                principalColumn: "Id");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Printers_Locations_LocationId",
                table: "Printers");

            migrationBuilder.DropIndex(
                name: "IX_Printers_LocationId",
                table: "Printers");

            migrationBuilder.RenameColumn(
                name: "DepartmentOrRoom",
                table: "Printers",
                newName: "Location");

            migrationBuilder.AddColumn<int>(
                name: "PhysicalLocationId",
                table: "Printers",
                type: "integer",
                nullable: true);

            migrationBuilder.CreateIndex(
                name: "IX_Printers_PhysicalLocationId",
                table: "Printers",
                column: "PhysicalLocationId");

            migrationBuilder.AddForeignKey(
                name: "FK_Printers_Locations_PhysicalLocationId",
                table: "Printers",
                column: "PhysicalLocationId",
                principalTable: "Locations",
                principalColumn: "Id");
        }
    }
}
