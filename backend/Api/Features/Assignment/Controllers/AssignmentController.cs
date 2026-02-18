using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using Api.Features.Assignment.Dtos;
using Api.Features.Assignment.Services;
using Api.Core;

namespace Api.Features.Assignment.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class AssignmentController : ControllerBase
    {
        private readonly IAssignmentService _assignmentService;

        public AssignmentController(IAssignmentService assignmentService)
        {
            _assignmentService = assignmentService;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var result = await _assignmentService.GetAllAsync();
            return Ok(result);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var result = await _assignmentService.GetByIdAsync(id);
            if (!result.success)
                return NotFound(result);
            return Ok(result);
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] CreateAssignmentDto createAssignmentDto)
        {
            var result = await _assignmentService.CreateAsync(createAssignmentDto);
            if (!result.success)
                return BadRequest(result);
            return CreatedAtAction(nameof(GetById), new { id = result.data?.Id }, result);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] UpdateAssignmentDto updateAssignmentDto)
        {
            var result = await _assignmentService.UpdateAsync(id, updateAssignmentDto);
            if (!result.success)
                return BadRequest(result);
            return Ok(result);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var result = await _assignmentService.DeleteAsync(id);
            if (!result.success)
                return BadRequest(result);
            return Ok(result);
        }

        [HttpGet("statistics")]
        public async Task<IActionResult> GetStatistics()
        {
            var result = await _assignmentService.GetStatisticsAsync();
            return Ok(result);
        }
    }
} 