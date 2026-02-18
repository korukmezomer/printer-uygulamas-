using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using Api.Features.SparePart.Dtos;
using Api.Features.SparePart.Services;
using Api.Core;

namespace Api.Features.SparePart.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class SparePartController : ControllerBase
    {
        private readonly ISparePartService _sparePartService;

        public SparePartController(ISparePartService sparePartService)
        {
            _sparePartService = sparePartService;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var result = await _sparePartService.GetAllAsync();
            return Ok(result);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var result = await _sparePartService.GetByIdAsync(id);
            if (!result.success)
                return NotFound(result);
            return Ok(result);
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] CreateSparePartDto createSparePartDto)
        {
            var result = await _sparePartService.CreateAsync(createSparePartDto);
            if (!result.success)
                return BadRequest(result);
            return CreatedAtAction(nameof(GetById), new { id = result.data?.Id }, result);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] UpdateSparePartDto updateSparePartDto)
        {
            var result = await _sparePartService.UpdateAsync(id, updateSparePartDto);
            if (!result.success)
                return BadRequest(result);
            return Ok(result);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var result = await _sparePartService.DeleteAsync(id);
            if (!result.success)
                return BadRequest(result);
            return Ok(result);
        }

        [HttpGet("statistics")]
        public async Task<IActionResult> GetStatistics()
        {
            var result = await _sparePartService.GetStatisticsAsync();
            return Ok(result);
        }
    }
} 