using Microsoft.AspNetCore.Mvc;
using Api.Features.Failure.Dtos;
using Api.Features.Failure.Services;

namespace Api.Features.Failure.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class FailureController : ControllerBase
    {
        private readonly IFailureService _failureService;

        public FailureController(IFailureService failureService)
        {
            _failureService = failureService;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var result = await _failureService.GetAllAsync();
            return Ok(result);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var result = await _failureService.GetByIdAsync(id);
            return Ok(result);
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] CreateFailureDto dto)
        {
            var result = await _failureService.CreateAsync(dto);
            if (result.success)
                return CreatedAtAction(nameof(GetById), new { id = result.data.Id }, result);
            return BadRequest(result);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] UpdateFailureDto dto)
        {
            var result = await _failureService.UpdateAsync(id, dto);
            return Ok(result);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var result = await _failureService.DeleteAsync(id);
            return Ok(result);
        }

        [HttpGet("statistics")]
        public async Task<IActionResult> GetStatistics()
        {
            var result = await _failureService.GetStatisticsAsync();
            return Ok(result);
        }
    }
} 