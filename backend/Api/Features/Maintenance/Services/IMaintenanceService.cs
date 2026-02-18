using Api.Core;
using Api.Features.Maintenance.Dtos;

namespace Api.Features.Maintenance.Services
{
    public interface IMaintenanceService
    {
        Task<Result<List<MaintenanceDto>>> GetAllAsync();
        Task<Result<MaintenanceDto>> GetByIdAsync(int id);
        Task<Result<MaintenanceDto>> CreateAsync(CreateMaintenanceDto createMaintenanceDto);
        Task<Result<MaintenanceDto>> UpdateAsync(int id, UpdateMaintenanceDto updateMaintenanceDto);
        Task<Result<bool>> DeleteAsync(int id);
        Task<Result<MaintenanceStatisticsDto>> GetStatisticsAsync();
    }
} 