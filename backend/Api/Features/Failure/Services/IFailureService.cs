using Api.Core;
using Api.Features.Failure.Dtos;

namespace Api.Features.Failure.Services
{
    public interface IFailureService
    {
        Task<Result<List<FailureDto>>> GetAllAsync();
        Task<Result<FailureDto>> GetByIdAsync(int id);
        Task<Result<FailureDto>> CreateAsync(CreateFailureDto dto);
        Task<Result<FailureDto>> UpdateAsync(int id, UpdateFailureDto dto);
        Task<Result<bool>> DeleteAsync(int id);
        Task<Result<FailureStatisticsDto>> GetStatisticsAsync();
    }
} 