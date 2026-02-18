using Api.Infrastructure;
using Microsoft.EntityFrameworkCore;
using System.Threading.Tasks;
using Api.Features.User.Entities;

namespace Api.Features.Auth.Repositories
{
    public class AuthRepository
    {
        private readonly KozmetikAppDbContext _context;
        public AuthRepository(KozmetikAppDbContext context)
        {
            _context = context;
        }
        public async Task<UserEntity?> GetUserByEmailAsync(string email)
        {
            return await _context.Users.FirstOrDefaultAsync(u => u.Email == email);
        }
        public async Task AddUserAsync(UserEntity user)
        {
            await _context.Users.AddAsync(user);
            await _context.SaveChangesAsync();
        }
    }
}
