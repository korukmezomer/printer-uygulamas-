using System.Threading.Tasks;
using System.Security.Cryptography;
using System.Text;
using Microsoft.Extensions.Configuration;
using System;
using System.IdentityModel.Tokens.Jwt;
using Microsoft.IdentityModel.Tokens;
using System.Security.Claims;
using Api.Features.User.Entities;
using Api.Features.Auth.Repositories;
using Api.Features.Auth.Dtos;

namespace Api.Features.Auth.Services
{
    public class AuthService
    {
        private readonly AuthRepository _repository;
        private readonly IConfiguration _config;
        public AuthService(AuthRepository repository, IConfiguration config)
        {
            _repository = repository;
            _config = config;
        }
        public async Task<AuthResultDto> LoginAsync(LoginDto dto)
        {
            var user = await _repository.GetUserByEmailAsync(dto.Email);
            if (user == null || user.PasswordHash != HashPassword(dto.Password))
                return null;
            var token = GenerateJwtToken(user);
            return new AuthResultDto { Token = token, Email = user.Email, Role = user.Role };
        }
        public async Task<AuthResultDto> RegisterAsync(RegisterDto dto)
        {
            var existing = await _repository.GetUserByEmailAsync(dto.Email);
            if (existing != null) return null;
            var user = new UserEntity
            {
                FirstName = dto.FirstName,
                LastName = dto.LastName,
                Email = dto.Email,
                PasswordHash = HashPassword(dto.Password),
                Role = "User"
            };
            await _repository.AddUserAsync(user);
            var token = GenerateJwtToken(user);
            return new AuthResultDto { Token = token, Email = user.Email, Role = user.Role };
        }
        private string HashPassword(string password)
        {
            using var sha = SHA256.Create();
            var bytes = sha.ComputeHash(Encoding.UTF8.GetBytes(password));
            return Convert.ToBase64String(bytes);
        }
        private string GenerateJwtToken(UserEntity user)
        {
            var claims = new[]
            {
                new Claim(JwtRegisteredClaimNames.Sub, user.Email),
                new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
                new Claim(ClaimTypes.Role, user.Role)
            };
            var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_config["Jwt:Key"]));
            var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);
            var token = new JwtSecurityToken(
                issuer: _config["Jwt:Issuer"],
                audience: _config["Jwt:Audience"],
                claims: claims,
                expires: DateTime.UtcNow.AddHours(2),
                signingCredentials: creds
            );
            return new JwtSecurityTokenHandler().WriteToken(token);
        }
    }
}
