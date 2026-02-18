using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using Api.Features.Warranty.Dtos;
using Api.Features.Warranty.Services;
using Api.Core;

namespace Api.Features.Warranty.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class WarrantyController : ControllerBase
    {
        private readonly WarrantyService _warrantyService;

        public WarrantyController(WarrantyService warrantyService)
        {
            _warrantyService = warrantyService;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var result = await _warrantyService.GetAllAsync();
            return Ok(result);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            try
            {
                var result = await _warrantyService.GetByIdAsync(id);
                if (result == null)
                    return NotFound(new { message = "Garanti bulunamadı" });
                return Ok(new { success = true, data = result, message = "Garanti başarıyla getirildi" });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Garanti getirilirken hata oluştu", error = ex.Message });
            }
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] CreateWarrantyDto createWarrantyDto)
        {
            try
            {
                var result = await _warrantyService.CreateAsync(createWarrantyDto);
                return Ok(new { success = true, data = result, message = "Garanti başarıyla oluşturuldu" });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Garanti oluşturulurken hata oluştu", error = ex.Message });
            }
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] UpdateWarrantyDto updateWarrantyDto)
        {
            try
            {
                var result = await _warrantyService.UpdateAsync(id, updateWarrantyDto);
                if (result == null)
                    return NotFound(new { message = "Garanti bulunamadı" });
                return Ok(new { success = true, data = result, message = "Garanti başarıyla güncellendi" });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Garanti güncellenirken hata oluştu", error = ex.Message });
            }
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            await _warrantyService.DeleteAsync(id);
            return NoContent();
        }

        [HttpGet("statistics")]
        public async Task<IActionResult> GetStatistics()
        {
            var result = await _warrantyService.GetStatisticsAsync();
            return Ok(result);
        }
    }
} 