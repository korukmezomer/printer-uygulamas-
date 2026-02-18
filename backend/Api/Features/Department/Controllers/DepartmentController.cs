using Microsoft.AspNetCore.Mvc;
using Api.Features.Department.Dtos;
using Api.Features.Department.Services;

namespace Api.Features.Department.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class DepartmentController : ControllerBase
    {
        private readonly DepartmentService _departmentService;

        public DepartmentController(DepartmentService departmentService)
        {
            _departmentService = departmentService;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<DepartmentDto>>> GetAll()
        {
            try
            {
                var departments = await _departmentService.GetAllAsync();
                return Ok(departments);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error retrieving departments", error = ex.Message });
            }
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<DepartmentDto>> GetById(int id)
        {
            try
            {
                var department = await _departmentService.GetByIdAsync(id);
                if (department == null)
                    return NotFound(new { message = "Department not found" });

                return Ok(department);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error retrieving department", error = ex.Message });
            }
        }

        [HttpPost]
        public async Task<ActionResult<DepartmentDto>> Create([FromBody] DepartmentDto departmentDto)
        {
            try
            {
                var createdDepartment = await _departmentService.CreateAsync(departmentDto);
                return CreatedAtAction(nameof(GetById), new { id = createdDepartment.Id }, createdDepartment);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error creating department", error = ex.Message });
            }
        }

        [HttpPut("{id}")]
        public async Task<ActionResult<DepartmentDto>> Update(int id, [FromBody] DepartmentDto departmentDto)
        {
            try
            {
                // Id'yi URL'den al, body'den alma
                departmentDto.Id = id;

                var updatedDepartment = await _departmentService.UpdateAsync(id, departmentDto);
                if (updatedDepartment == null)
                    return NotFound(new { message = "Department not found" });

                return Ok(updatedDepartment);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error updating department", error = ex.Message });
            }
        }

        [HttpDelete("{id}")]
        public async Task<ActionResult> Delete(int id)
        {
            try
            {
                await _departmentService.DeleteAsync(id);
                return NoContent();
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error deleting department", error = ex.Message });
            }
        }
    }
} 