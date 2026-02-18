using System.Collections.Generic;
using System.Threading.Tasks;

namespace Api.Core
{
    public abstract class Service<TEntity, TDto> : IService<TDto>
        where TEntity : class
        where TDto : class
    {
        protected readonly IRepository<TEntity> _repository;

        public Service(IRepository<TEntity> repository)
        {
            _repository = repository;
        }

        public abstract Task<TDto> GetByIdAsync(int id);
        public abstract Task<IEnumerable<TDto>> GetAllAsync();
        public abstract Task<TDto> AddAsync(TDto dto);
        public abstract Task<TDto> UpdateAsync(int id, TDto dto);
        public abstract Task DeleteAsync(int id);
    }
} 