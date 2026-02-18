using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using Api.Features.TonerUsage.Dtos;
using Api.Features.TonerUsage.Services;
using Api.Core;

namespace Api.Features.TonerUsage.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class TonerUsageController : ControllerBase
    {
        private readonly ITonerUsageService _tonerUsageService;

        public TonerUsageController(ITonerUsageService tonerUsageService)
        {
            _tonerUsageService = tonerUsageService;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var result = await _tonerUsageService.GetAllAsync();
            return Ok(result);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var result = await _tonerUsageService.GetByIdAsync(id);
            if (!result.success)
                return NotFound(result);
            return Ok(result);
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] CreateTonerUsageDto createTonerUsageDto)
        {
            var result = await _tonerUsageService.CreateAsync(createTonerUsageDto);
            if (!result.success)
                return BadRequest(result);
            return CreatedAtAction(nameof(GetById), new { id = result.data?.Id }, result);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] UpdateTonerUsageDto updateTonerUsageDto)
        {
            var result = await _tonerUsageService.UpdateAsync(id, updateTonerUsageDto);
            if (!result.success)
                return BadRequest(result);
            return Ok(result);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var result = await _tonerUsageService.DeleteAsync(id);
            if (!result.success)
                return BadRequest(result);
            return Ok(result);
        }

        [HttpGet("statistics")]
        public async Task<IActionResult> GetStatistics()
        {
            var result = await _tonerUsageService.GetStatisticsAsync();
            return Ok(result);
        }
    }
} 