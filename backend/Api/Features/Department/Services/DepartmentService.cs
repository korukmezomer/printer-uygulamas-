using Api.Core;
using Api.Features.Department.Entities;
using Api.Features.Department.Dtos;
using Api.Features.Department.Repositories;

namespace Api.Features.Department.Services
{
    public class DepartmentService : Service<DepartmentEntity, DepartmentDto>, IService<DepartmentDto>
    {
        public DepartmentService(DepartmentRepository repository) : base(repository) { }
        
        public override async Task<DepartmentDto> GetByIdAsync(int id)
        {
            var entity = await _repository.GetByIdAsync(id);
            return entity != null ? MapToDto(entity) : null;
        }
        
        public override async Task<IEnumerable<DepartmentDto>> GetAllAsync()
        {
            var entities = await _repository.GetAllAsync();
            return entities.Select(MapToDto);
        }
        
        public override async Task<DepartmentDto> AddAsync(DepartmentDto dto)
        {
            var entity = MapToEntity(dto);
            var result = await _repository.AddAsync(entity);
            return MapToDto(result);
        }
        
        public override async Task<DepartmentDto> UpdateAsync(int id, DepartmentDto dto)
        {
            var entity = MapToEntity(dto);
            entity.Id = id;
            var result = await _repository.UpdateAsync(entity);
            return result != null ? MapToDto(result) : null;
        }
        
        public override async Task DeleteAsync(int id)
        {
            await _repository.DeleteAsync(id);
        }
        
        public async Task<DepartmentDto> CreateAsync(DepartmentDto dto)
        {
            return await AddAsync(dto);
        }
        
        private DepartmentDto MapToDto(DepartmentEntity entity)
        {
            return new DepartmentDto
            {
                Id = entity.Id,
                Name = entity.Name,
                Description = entity.Description,
                Manager = entity.Manager,
                ContactNumber = entity.ContactNumber,
                Email = entity.Email,
                Building = entity.Building,
                Floor = entity.Floor,
                Room = entity.Room,
                ContactPerson = entity.ContactPerson,
                ContactPhone = entity.ContactPhone,
                ContactEmail = entity.ContactEmail,
                Notes = entity.Notes,
                IsActive = entity.IsActive,
                CreatedAt = entity.CreatedAt,
                UpdatedAt = entity.UpdatedAt ?? DateTime.UtcNow
            };
        }
        
        private DepartmentEntity MapToEntity(DepartmentDto dto)
        {
            return new DepartmentEntity
            {
                Id = dto.Id,
                Name = dto.Name,
                Description = dto.Description,
                Manager = dto.Manager,
                ContactNumber = dto.ContactNumber,
                Email = dto.Email,
                Building = dto.Building,
                Floor = dto.Floor,
                Room = dto.Room,
                ContactPerson = dto.ContactPerson,
                ContactPhone = dto.ContactPhone,
                ContactEmail = dto.ContactEmail,
                Notes = dto.Notes,
                IsActive = dto.IsActive,
                CreatedAt = dto.CreatedAt,
                UpdatedAt = dto.UpdatedAt
            };
        }
    }
} 