using Api.Core;
using Api.Features.Printer.Entities;

namespace Api.Features.Printer.Repositories
{
    public interface IPrinterRepository : IRepository<PrinterEntity>
    {
        Task<PrinterEntity?> GetBySerialNumberAsync(string serialNumber);
        Task<List<PrinterEntity>> GetByStatusAsync(PrinterStatus status);
        Task<List<PrinterEntity>> GetByLocationAsync(string location);
        Task<List<PrinterEntity>> GetUnassignedAsync();
    }
} 