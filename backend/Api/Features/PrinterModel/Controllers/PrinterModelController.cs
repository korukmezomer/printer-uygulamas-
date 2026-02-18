using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using Api.Features.PrinterModel.Dtos;
using Api.Features.PrinterModel.Services;
using Api.Core;

namespace Api.Features.PrinterModel.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class PrinterModelController : ControllerBase
    {
        private readonly IPrinterModelService _printerModelService;

        public PrinterModelController(IPrinterModelService printerModelService)
        {
            _printerModelService = printerModelService;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            Console.WriteLine("PrinterModelController.GetAll() called");
            var result = await _printerModelService.GetAllAsync();
            Console.WriteLine($"PrinterModelController.GetAll() result: {result?.success}, data count: {result?.data?.Count() ?? 0}");
            return Ok(result);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var result = await _printerModelService.GetByIdAsync(id);
            if (!result.success)
                return NotFound(result);
            return Ok(result);
        }

        [HttpGet("{id}/cost-analysis")]
        public async Task<IActionResult> GetCostAnalysis(int id)
        {
            var result = await _printerModelService.GetCostAnalysisAsync(id);
            if (!result.success)
                return NotFound(result);
            return Ok(result);
        }

        [HttpGet("{id}/combined-analysis")]
        public async Task<IActionResult> GetCombinedAnalysis(int id)
        {
            var result = await _printerModelService.GetCombinedAnalysisAsync(id);
            if (!result.success)
                return NotFound(result);
            return Ok(result);
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] CreatePrinterModelDto createPrinterModelDto)
        {
            var result = await _printerModelService.CreateAsync(createPrinterModelDto);
            if (!result.success)
                return BadRequest(result);
            return CreatedAtAction(nameof(GetById), new { id = result.data?.Id }, result);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] UpdatePrinterModelDto updatePrinterModelDto)
        {
            var result = await _printerModelService.UpdateAsync(id, updatePrinterModelDto);
            if (!result.success)
                return BadRequest(result);
            return Ok(result);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var result = await _printerModelService.DeleteAsync(id);
            if (!result.success)
                return BadRequest(result);
            return Ok(result);
        }
    }
} 