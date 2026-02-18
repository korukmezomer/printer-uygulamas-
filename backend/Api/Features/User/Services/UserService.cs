using Api.Core;
using Api.Features.User.Repositories;
using Api.Features.User.Dtos;
using Api.Features.User.Entities;
using System.Collections.Generic;
using System.Threading.Tasks;
using System.Linq;

namespace Api.Features.User.Services
{
    public class UserService : IService<UserDto>
    {
        private readonly UserRepository _repository;
        public UserService(UserRepository repository)
        {
            _repository = repository;
        }
        public async Task<UserDto> GetByIdAsync(int id)
        {
            var user = await _repository.GetByIdAsync(id);
            return user == null ? null : ToDto(user);
        }
        public async Task<IEnumerable<UserDto>> GetAllAsync()
        {
            var users = await _repository.GetAllAsync();
            var dtos = new List<UserDto>();
            foreach (var user in users)
                dtos.Add(ToDto(user));
            return dtos;
        }
        public async Task<UserDto> AddAsync(UserDto dto)
        {
            var entity = new UserEntity
            {
                FirstName = dto.FirstName,
                LastName = dto.LastName,
                Email = dto.Email,
                Role = dto.Role
            };
            await _repository.AddAsync(entity);
            await _repository.SaveChangesAsync();
            dto.Id = entity.Id;
            return dto;
        }
        public async Task<UserDto> UpdateAsync(int id, UserDto dto)
        {
            var entity = await _repository.GetByIdAsync(id);
            if (entity == null) return null;
            entity.FirstName = dto.FirstName;
            entity.LastName = dto.LastName;
            entity.Email = dto.Email;
            entity.Role = dto.Role;
            _repository.Update(entity);
            await _repository.SaveChangesAsync();
            return ToDto(entity);
        }
        public async Task DeleteAsync(int id)
        {
            var entity = await _repository.GetByIdAsync(id);
            if (entity != null)
            {
                _repository.Delete(entity);
                await _repository.SaveChangesAsync();
            }
        }
        public async Task<Result<UserStatisticsDto>> GetStatisticsAsync()
        {
            try
            {
                var users = await _repository.GetAllAsync();
                var activeUsers = users.Where(u => u.IsActive).ToList();

                var statistics = new UserStatisticsDto
                {
                    TotalUsers = activeUsers.Count,
                    AdminUsers = activeUsers.Count(u => u.Role == "Admin"),
                    RegularUsers = activeUsers.Count(u => u.Role == "User"),
                    ManagerUsers = activeUsers.Count(u => u.Role == "Manager")
                };

                return Result<UserStatisticsDto>.SuccessResult(statistics);
            }
            catch (Exception ex)
            {
                return Result<UserStatisticsDto>.FailureResult($"Kullanıcı istatistikleri getirilirken hata oluştu: {ex.Message}");
            }
        }
        private UserDto ToDto(UserEntity entity) => new UserDto
        {
            Id = entity.Id,
            FirstName = entity.FirstName,
            LastName = entity.LastName,
            Email = entity.Email,
            Role = entity.Role
        };
    }
}
