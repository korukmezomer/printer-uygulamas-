using Api.Core;
using Api.Features.SparePart.Dtos;

namespace Api.Features.SparePart.Services
{
    public interface ISparePartService
    {
        Task<ServiceResult<IEnumerable<SparePartDto>>> GetAllAsync();
        Task<ServiceResult<SparePartDto>> GetByIdAsync(int id);
        Task<ServiceResult<SparePartDto>> CreateAsync(CreateSparePartDto createSparePartDto);
        Task<ServiceResult<SparePartDto>> UpdateAsync(int id, UpdateSparePartDto updateSparePartDto);
        Task<ServiceResult<bool>> DeleteAsync(int id);
        Task<ServiceResult<object>> GetStatisticsAsync();
    }
} 