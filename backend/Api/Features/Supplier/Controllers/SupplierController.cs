using Api.Features.Supplier.Entities;
using Api.Features.Supplier.Services;
using Api.Features.Supplier.Dtos;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using Api.Core;
using System.Threading.Tasks;
using System.Collections.Generic;
using System.Linq;
using System;

namespace Api.Features.Supplier.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class SupplierController : ControllerBase
    {
        private readonly ISupplierService _supplierService;
        
        public SupplierController(ISupplierService supplierService)
        {
            _supplierService = supplierService;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var result = await _supplierService.GetAllAsync();
            return Ok(result);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var result = await _supplierService.GetByIdAsync(id);
            if (!result.success)
                return NotFound(result);
            return Ok(result);
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] CreateSupplierDto createDto)
        {
            var result = await _supplierService.CreateAsync(createDto);
            if (!result.success)
                return BadRequest(result);
            return CreatedAtAction(nameof(GetById), new { id = result.data?.Id }, result);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] UpdateSupplierDto updateDto)
        {
            var result = await _supplierService.UpdateAsync(id, updateDto);
            if (!result.success)
                return BadRequest(result);
            return Ok(result);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var result = await _supplierService.DeleteAsync(id);
            if (!result.success)
                return BadRequest(result);
            return Ok(result);
        }

        [HttpGet("type/{type}")]
        public async Task<IActionResult> GetByType(string type)
        {
            if (!Enum.TryParse<SupplierType>(type, out var supplierType))
                return BadRequest("Invalid supplier type");

            var result = await _supplierService.GetByTypeAsync(supplierType);
            return Ok(result);
        }

        [HttpGet("statistics")]
        public async Task<IActionResult> GetStatistics()
        {
            var suppliersResult = await _supplierService.GetAllAsync();
            var activeCountResult = await _supplierService.GetActiveSupplierCountAsync();
            
            if (!suppliersResult.success || !activeCountResult.success)
                return BadRequest("Error retrieving statistics");

            var suppliers = suppliersResult.data;
            var activeCount = activeCountResult.data;
            
            var totalSpent = suppliers?.Sum(s => s.Printers?.Sum(p => p.PurchasePrice) ?? 0 + 
                                               s.SpareParts?.Sum(sp => sp.UnitCost * sp.CurrentStock) ?? 0 + 
                                               s.TonerUsages?.Sum(t => t.TonerCost) ?? 0) ?? 0;

            var typeStats = suppliers?.GroupBy(s => s.Type)
                .Select(g => new SupplierTypeStatisticsDto
                {
                    Type = g.Key,
                    Count = g.Count(),
                    TotalSpent = g.Sum(s => (s.Printers?.Sum(p => p.PurchasePrice) ?? 0) + 
                                           (s.SpareParts?.Sum(sp => sp.UnitCost * sp.CurrentStock) ?? 0) + 
                                           (s.TonerUsages?.Sum(t => t.TonerCost) ?? 0)),
                    TotalItems = g.Sum(s => (s.Printers?.Count ?? 0) + (s.SpareParts?.Count ?? 0) + (s.TonerUsages?.Count ?? 0))
                }).ToList() ?? new List<SupplierTypeStatisticsDto>();

            var topSuppliers = suppliers?.Select(s => new SupplierPerformanceDto
            {
                Id = s.Id,
                Name = s.Name,
                Type = s.Type,
                TotalSpent = (s.Printers?.Sum(p => p.PurchasePrice) ?? 0) + 
                             (s.SpareParts?.Sum(sp => sp.UnitCost * sp.CurrentStock) ?? 0) + 
                             (s.TonerUsages?.Sum(t => t.TonerCost) ?? 0),
                ItemCount = (s.Printers?.Count ?? 0) + (s.SpareParts?.Count ?? 0) + (s.TonerUsages?.Count ?? 0),
                AverageCost = (s.Printers?.Count ?? 0) + (s.SpareParts?.Count ?? 0) + (s.TonerUsages?.Count ?? 0) > 0 ? 
                             ((s.Printers?.Sum(p => p.PurchasePrice) ?? 0) + 
                              (s.SpareParts?.Sum(sp => sp.UnitCost * sp.CurrentStock) ?? 0) + 
                              (s.TonerUsages?.Sum(t => t.TonerCost) ?? 0)) / ((s.Printers?.Count ?? 0) + (s.SpareParts?.Count ?? 0) + (s.TonerUsages?.Count ?? 0)) : 0,
                OrderCount = (s.Printers?.Count ?? 0) + (s.SpareParts?.Count ?? 0) + (s.TonerUsages?.Count ?? 0)
            }).OrderByDescending(s => s.TotalSpent).Take(10).ToList() ?? new List<SupplierPerformanceDto>();

            var statistics = new SupplierStatisticsDto
            {
                TotalSuppliers = suppliers?.Count() ?? 0,
                ActiveSuppliers = activeCount,
                TotalSpent = totalSpent,
                TypeStatistics = typeStats,
                TopSuppliers = topSuppliers
            };

            return Ok(new ServiceResult<SupplierStatisticsDto>
            {
                success = true,
                data = statistics,
                message = "Statistics retrieved successfully"
            });
        }
    }
} 