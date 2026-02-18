using Microsoft.AspNetCore.Mvc;
using Api.Features.CostAnalysis.Dtos;
using Api.Features.CostAnalysis.Services;

namespace Api.Features.CostAnalysis.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CostAnalysisController : ControllerBase
    {
        private readonly CostAnalysisService _costAnalysisService;

        public CostAnalysisController(CostAnalysisService costAnalysisService)
        {
            _costAnalysisService = costAnalysisService;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var result = await _costAnalysisService.GetAllWithServiceResultAsync();
            return Ok(result);
        }

        [HttpGet("real-time")]
        public async Task<IActionResult> GetRealTimeCostAnalysis()
        {
            var result = await _costAnalysisService.GetRealTimeCostAnalysisAsync();
            return Ok(result);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<CostAnalysisDto>> GetById(int id)
        {
            try
            {
                var costAnalysis = await _costAnalysisService.GetByIdAsync(id);
                if (costAnalysis == null)
                    return NotFound(new { success = false, message = "Cost analysis not found" });

                return Ok(new { success = true, data = costAnalysis });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { success = false, message = "Error retrieving cost analysis", error = ex.Message });
            }
        }

        [HttpPost]
        public async Task<ActionResult<CostAnalysisDto>> Create([FromBody] CreateCostAnalysisDto createCostAnalysisDto)
        {
            try
            {
                Console.WriteLine($"Received request: {System.Text.Json.JsonSerializer.Serialize(createCostAnalysisDto)}");
                
                if (createCostAnalysisDto == null)
                {
                    return BadRequest(new { message = "Request body is null" });
                }

                if (createCostAnalysisDto.PrinterId <= 0)
                {
                    return BadRequest(new { message = "PrinterId is required and must be greater than 0" });
                }

                var costAnalysisDto = new CostAnalysisDto
                {
                    PrinterId = createCostAnalysisDto.PrinterId,
                    AnalysisDate = createCostAnalysisDto.AnalysisDate,
                    TotalPurchaseCost = createCostAnalysisDto.TotalPurchaseCost,
                    TotalTonerCost = createCostAnalysisDto.TotalTonerCost,
                    TotalSparePartCost = createCostAnalysisDto.TotalSparePartCost,
                    TotalMaintenanceCost = createCostAnalysisDto.TotalMaintenanceCost,
                    TotalRepairCost = createCostAnalysisDto.TotalRepairCost,
                    TotalOperatingCost = createCostAnalysisDto.TotalOperatingCost,
                    TotalPagesPrinted = createCostAnalysisDto.TotalPagesPrinted,
                    CostPerPage = createCostAnalysisDto.CostPerPage,
                    CostPerMonth = createCostAnalysisDto.CostPerMonth,
                    CostPerYear = createCostAnalysisDto.CostPerYear,
                    MonthsInService = createCostAnalysisDto.MonthsInService,
                    AmortizationCost = createCostAnalysisDto.AmortizationCost,
                    EfficiencyScore = createCostAnalysisDto.EfficiencyScore,
                    AnalysisNotes = createCostAnalysisDto.AnalysisNotes,
                    Recommendations = createCostAnalysisDto.Recommendations
                };
                
                var createdCostAnalysis = await _costAnalysisService.CreateAsync(costAnalysisDto);
                Console.WriteLine($"Created cost analysis: {System.Text.Json.JsonSerializer.Serialize(createdCostAnalysis)}");
                return Ok(new { success = true, data = createdCostAnalysis, message = "Maliyet analizi başarıyla oluşturuldu" });
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Error creating cost analysis: {ex.Message}");
                Console.WriteLine($"StackTrace: {ex.StackTrace}");
                return StatusCode(500, new { message = "Error creating cost analysis", error = ex.Message });
            }
        }

        [HttpPut("{id}")]
        public async Task<ActionResult<CostAnalysisDto>> Update(int id, [FromBody] CostAnalysisDto costAnalysisDto)
        {
            try
            {
                if (id != costAnalysisDto.Id)
                    return BadRequest(new { success = false, message = "Id mismatch" });

                var updatedCostAnalysis = await _costAnalysisService.UpdateAsync(id, costAnalysisDto);
                if (updatedCostAnalysis == null)
                    return NotFound(new { success = false, message = "Cost analysis not found" });

                return Ok(new { success = true, data = updatedCostAnalysis });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { success = false, message = "Error updating cost analysis", error = ex.Message });
            }
        }

        [HttpDelete("{id}")]
        public async Task<ActionResult> Delete(int id)
        {
            try
            {
                await _costAnalysisService.DeleteAsync(id);
                return NoContent();
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error deleting cost analysis", error = ex.Message });
            }
        }
    }
} 