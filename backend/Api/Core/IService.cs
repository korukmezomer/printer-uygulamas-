using System.Collections.Generic;
using System.Threading.Tasks;

namespace Api.Core
{
    public interface IService<TDto>
    {
        Task<TDto> GetByIdAsync(int id);
        Task<IEnumerable<TDto>> GetAllAsync();
        Task<TDto> AddAsync(TDto dto);
        Task<TDto> UpdateAsync(int id, TDto dto);
        Task DeleteAsync(int id);
    }
}
