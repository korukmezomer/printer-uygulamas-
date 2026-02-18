using Api.Core;
using Api.Features.Printer.Dtos;

namespace Api.Features.Printer.Services
{
    public interface IPrinterService
    {
        Task<Result<List<PrinterDto>>> GetAllAsync();
        Task<Result<List<PrinterDto>>> GetUnassignedAsync();
        Task<Result<PrinterDto>> GetByIdAsync(int id);
        Task<Result<PrinterDto>> CreateAsync(CreatePrinterDto createPrinterDto);
        Task<Result<PrinterDto>> UpdateAsync(int id, UpdatePrinterDto updatePrinterDto);
        Task<Result<bool>> DeleteAsync(int id);
        Task<Result<PrinterStatisticsDto>> GetStatisticsAsync();
    }
} 