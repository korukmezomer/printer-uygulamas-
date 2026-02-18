using Api.Core;
using Api.Infrastructure;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using System.Threading.Tasks;
using Api.Features.User.Entities;

namespace Api.Features.User.Repositories
{
    public class UserRepository : IRepository<UserEntity>
    {
        private readonly KozmetikAppDbContext _context;
        public UserRepository(KozmetikAppDbContext context)
        {
            _context = context;
        }

        public async Task<UserEntity> AddAsync(UserEntity entity)
        {
            var result = await _context.Users.AddAsync(entity);
            await _context.SaveChangesAsync();
            return result.Entity;
        }
        public void Delete(UserEntity entity) => _context.Users.Remove(entity);
        public async Task DeleteAsync(int id)
        {
            var entity = await _context.Users.FindAsync(id);
            if (entity != null)
            {
                _context.Users.Remove(entity);
                await _context.SaveChangesAsync();
            }
        }
        public async Task<IEnumerable<UserEntity>> GetAllAsync() => await _context.Users.ToListAsync();
        public async Task<UserEntity?> GetByIdAsync(int id) => await _context.Users.FindAsync(id);
        public void Update(UserEntity entity) => _context.Users.Update(entity);
        public async Task<UserEntity?> UpdateAsync(UserEntity entity)
        {
            _context.Users.Update(entity);
            await _context.SaveChangesAsync();
            return entity;
        }
        public async Task SaveChangesAsync() => await _context.SaveChangesAsync();
    }
}
