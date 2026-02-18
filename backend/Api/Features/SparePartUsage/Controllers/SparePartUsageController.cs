using Microsoft.AspNetCore.Mvc;
using Api.Features.SparePartUsage.Dtos;
using Api.Features.SparePartUsage.Services;
using Api.Core;

namespace Api.Features.SparePartUsage.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class SparePartUsageController : ControllerBase
    {
        private readonly SparePartUsageService _sparePartUsageService;

        public SparePartUsageController(SparePartUsageService sparePartUsageService)
        {
            _sparePartUsageService = sparePartUsageService;
        }

        [HttpGet]
        public async Task<ActionResult<ServiceResult<IEnumerable<SparePartUsageDto>>>> GetAll()
        {
            try
            {
                var sparePartUsages = await _sparePartUsageService.GetAllAsync();
                return Ok(new ServiceResult<IEnumerable<SparePartUsageDto>>
                {
                    success = true,
                    data = sparePartUsages,
                    message = "Yedek parça kullanımları başarıyla getirildi"
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new ServiceResult<IEnumerable<SparePartUsageDto>>
                {
                    success = false,
                    message = $"Yedek parça kullanımları getirilirken hata oluştu: {ex.Message}"
                });
            }
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<ServiceResult<SparePartUsageDto>>> GetById(int id)
        {
            try
            {
                var sparePartUsage = await _sparePartUsageService.GetByIdAsync(id);
                if (sparePartUsage == null)
                {
                    return NotFound(new ServiceResult<SparePartUsageDto>
                    {
                        success = false,
                        message = "Yedek parça kullanımı bulunamadı"
                    });
                }

                return Ok(new ServiceResult<SparePartUsageDto>
                {
                    success = true,
                    data = sparePartUsage,
                    message = "Yedek parça kullanımı başarıyla getirildi"
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new ServiceResult<SparePartUsageDto>
                {
                    success = false,
                    message = $"Yedek parça kullanımı getirilirken hata oluştu: {ex.Message}"
                });
            }
        }

        [HttpPost]
        public async Task<ActionResult<ServiceResult<SparePartUsageDto>>> Create([FromBody] CreateSparePartUsageDto createDto)
        {
            try
            {
                var sparePartUsageDto = new SparePartUsageDto
                {
                    SparePartId = createDto.SparePartId,
                    PrinterId = createDto.PrinterId,
                    InstallDate = createDto.InstallDate,
                    Cost = createDto.Cost,
                    Technician = createDto.Technician,
                    Company = createDto.Company,
                    Reason = createDto.Reason,
                    Notes = createDto.Notes,
                    Status = "Installed"
                };

                var createdSparePartUsage = await _sparePartUsageService.CreateAsync(sparePartUsageDto);
                return CreatedAtAction(nameof(GetById), new { id = createdSparePartUsage.Id }, new ServiceResult<SparePartUsageDto>
                {
                    success = true,
                    data = createdSparePartUsage,
                    message = "Yedek parça kullanımı başarıyla oluşturuldu"
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new ServiceResult<SparePartUsageDto>
                {
                    success = false,
                    message = $"Yedek parça kullanımı oluşturulurken hata oluştu: {ex.Message}"
                });
            }
        }

        [HttpPut("{id}")]
        public async Task<ActionResult<ServiceResult<SparePartUsageDto>>> Update(int id, [FromBody] UpdateSparePartUsageDto updateDto)
        {
            try
            {
                Console.WriteLine($"Update request received for id: {id}");
                Console.WriteLine($"Update data: {System.Text.Json.JsonSerializer.Serialize(updateDto)}");
                
                var existingUsage = await _sparePartUsageService.GetByIdAsync(id);
                if (existingUsage == null)
                {
                    Console.WriteLine($"SparePartUsage with id {id} not found");
                    return NotFound(new ServiceResult<SparePartUsageDto>
                    {
                        success = false,
                        message = "Yedek parça kullanımı bulunamadı"
                    });
                }

                Console.WriteLine($"Existing usage found: {System.Text.Json.JsonSerializer.Serialize(existingUsage)}");

                // Create a new DTO with updated values
                var updatedDto = new SparePartUsageDto
                {
                    Id = existingUsage.Id,
                    SparePartId = existingUsage.SparePartId,
                    PrinterId = existingUsage.PrinterId,
                    InstallDate = updateDto.InstallDate ?? existingUsage.InstallDate,
                    RemovalDate = updateDto.RemovalDate ?? existingUsage.RemovalDate,
                    Cost = updateDto.Cost ?? existingUsage.Cost,
                    Technician = updateDto.Technician ?? existingUsage.Technician,
                    Company = updateDto.Company ?? existingUsage.Company,
                    Status = updateDto.Status ?? existingUsage.Status,
                    Reason = updateDto.Reason ?? existingUsage.Reason,
                    Notes = updateDto.Notes ?? existingUsage.Notes,
                    PagesPrinted = updateDto.PagesPrinted ?? existingUsage.PagesPrinted,
                    CreatedAt = existingUsage.CreatedAt,
                    UpdatedAt = DateTime.UtcNow
                };

                Console.WriteLine($"Updated DTO: {System.Text.Json.JsonSerializer.Serialize(updatedDto)}");

                var updatedSparePartUsage = await _sparePartUsageService.UpdateAsync(id, updatedDto);
                if (updatedSparePartUsage == null)
                {
                    Console.WriteLine($"UpdateAsync returned null for id {id}");
                    return NotFound(new ServiceResult<SparePartUsageDto>
                    {
                        success = false,
                        message = "Yedek parça kullanımı bulunamadı"
                    });
                }

                Console.WriteLine($"Update successful: {System.Text.Json.JsonSerializer.Serialize(updatedSparePartUsage)}");

                return Ok(new ServiceResult<SparePartUsageDto>
                {
                    success = true,
                    data = updatedSparePartUsage,
                    message = "Yedek parça kullanımı başarıyla güncellendi"
                });
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Exception in Update: {ex.Message}");
                Console.WriteLine($"StackTrace: {ex.StackTrace}");
                return StatusCode(500, new ServiceResult<SparePartUsageDto>
                {
                    success = false,
                    message = $"Yedek parça kullanımı güncellenirken hata oluştu: {ex.Message}"
                });
            }
        }

        [HttpDelete("{id}")]
        public async Task<ActionResult<ServiceResult<bool>>> Delete(int id)
        {
            try
            {
                await _sparePartUsageService.DeleteAsync(id);
                return Ok(new ServiceResult<bool>
                {
                    success = true,
                    data = true,
                    message = "Yedek parça kullanımı başarıyla silindi"
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new ServiceResult<bool>
                {
                    success = false,
                    message = $"Yedek parça kullanımı silinirken hata oluştu: {ex.Message}"
                });
            }
        }
    }
} 