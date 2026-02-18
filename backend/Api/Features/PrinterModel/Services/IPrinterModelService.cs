using Api.Core;
using Api.Features.PrinterModel.Dtos;

namespace Api.Features.PrinterModel.Services
{
    public interface IPrinterModelService
    {
        Task<ServiceResult<IEnumerable<PrinterModelDto>>> GetAllAsync();
        Task<ServiceResult<PrinterModelDto>> GetByIdAsync(int id);
        Task<ServiceResult<PrinterModelCostAnalysisDto>> GetCostAnalysisAsync(int id);
        Task<ServiceResult<PrinterModelCombinedAnalysisDto>> GetCombinedAnalysisAsync(int id);
        Task<ServiceResult<PrinterModelDto>> CreateAsync(CreatePrinterModelDto createPrinterModelDto);
        Task<ServiceResult<PrinterModelDto>> UpdateAsync(int id, UpdatePrinterModelDto updatePrinterModelDto);
        Task<ServiceResult<bool>> DeleteAsync(int id);
    }
} 