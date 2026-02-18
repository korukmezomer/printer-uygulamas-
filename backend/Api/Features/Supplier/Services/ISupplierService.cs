using Api.Core;
using Api.Features.Supplier.Dtos;
using Api.Features.Supplier.Entities;

namespace Api.Features.Supplier.Services
{
    public interface ISupplierService
    {
        Task<ServiceResult<IEnumerable<SupplierDto>>> GetAllAsync();
        Task<ServiceResult<SupplierDto>> GetByIdAsync(int id);
        Task<ServiceResult<SupplierDto>> CreateAsync(CreateSupplierDto createSupplierDto);
        Task<ServiceResult<SupplierDto>> UpdateAsync(int id, UpdateSupplierDto updateSupplierDto);
        Task<ServiceResult<bool>> DeleteAsync(int id);
        Task<ServiceResult<int>> GetActiveSupplierCountAsync();
        Task<ServiceResult<IEnumerable<SupplierDto>>> GetByTypeAsync(SupplierType type);
    }
} 