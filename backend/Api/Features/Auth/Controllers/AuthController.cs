using Microsoft.AspNetCore.Mvc;
using System.Threading.Tasks;
using Api.Features.Auth.Services;
using Api.Features.Auth.Dtos;

namespace Api.Features.Auth.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly AuthService _service;
        public AuthController(AuthService service)
        {
            _service = service;
        }
        [HttpPost("login")]
        public async Task<IActionResult> Login(LoginDto dto)
        {
            var result = await _service.LoginAsync(dto);
            if (result == null) return Unauthorized();
            return Ok(result);
        }
        [HttpPost("register")]
        public async Task<IActionResult> Register(RegisterDto dto)
        {
            var result = await _service.RegisterAsync(dto);
            if (result == null) return BadRequest("Email already exists");
            return Ok(result);
        }
    }
}
