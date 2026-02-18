using Api.Core;
using Api.Features.TonerUsage.Dtos;

namespace Api.Features.TonerUsage.Services
{
    public interface ITonerUsageService
    {
        Task<ServiceResult<IEnumerable<TonerUsageDto>>> GetAllAsync();
        Task<ServiceResult<TonerUsageDto>> GetByIdAsync(int id);
        Task<ServiceResult<TonerUsageDto>> CreateAsync(CreateTonerUsageDto createTonerUsageDto);
        Task<ServiceResult<TonerUsageDto>> UpdateAsync(int id, UpdateTonerUsageDto updateTonerUsageDto);
        Task<ServiceResult<bool>> DeleteAsync(int id);
        Task<ServiceResult<object>> GetStatisticsAsync();
    }
} 