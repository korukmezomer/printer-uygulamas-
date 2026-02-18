using Api.Core;
using Api.Features.CostAnalysis.Dtos;

namespace Api.Features.CostAnalysis.Services
{
    public interface ICostAnalysisService
    {
        Task<ServiceResult<IEnumerable<CostAnalysisDto>>> GetAllWithServiceResultAsync();
        Task<ServiceResult<IEnumerable<RealTimeCostAnalysisDto>>> GetRealTimeCostAnalysisAsync();
        Task<ServiceResult<CostAnalysisDto>> GetByIdAsync(int id);
        Task<ServiceResult<CostAnalysisDto>> CreateAsync(CreateCostAnalysisDto createCostAnalysisDto);
        Task<ServiceResult<CostAnalysisDto>> UpdateAsync(int id, UpdateCostAnalysisDto updateCostAnalysisDto);
        Task<ServiceResult<bool>> DeleteAsync(int id);
    }
} 