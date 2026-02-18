using Api.Core;
using Api.Features.CostAnalysis.Dtos;
using Api.Features.CostAnalysis.Entities;
using Api.Features.CostAnalysis.Repositories;
using Api.Features.Printer.Entities;
using Api.Features.TonerUsage.Entities;
using Api.Features.SparePartUsage.Entities;
using Api.Features.Maintenance.Entities;
using Api.Features.Failure.Entities;
using Api.Features.Assignment.Entities;
using Api.Infrastructure;
using Microsoft.EntityFrameworkCore;

namespace Api.Features.CostAnalysis.Services
{
    public class CostAnalysisService : Service<CostAnalysisEntity, CostAnalysisDto>, IService<CostAnalysisDto>
    {
        private readonly KozmetikAppDbContext _context;

        public CostAnalysisService(CostAnalysisRepository repository, KozmetikAppDbContext context) : base(repository) 
        {
            _context = context;
        }
        
        public override async Task<CostAnalysisDto> GetByIdAsync(int id)
        {
            var entity = await _repository.GetByIdAsync(id);
            return entity != null ? MapToDto(entity) : null;
        }
        
        public override async Task<IEnumerable<CostAnalysisDto>> GetAllAsync()
        {
            var entities = await _repository.GetAllAsync();
            return entities.Select(MapToDto);
        }

        public async Task<ServiceResult<IEnumerable<CostAnalysisDto>>> GetAllWithServiceResultAsync()
        {
            try
            {
                var entities = await _repository.GetAllAsync();
                var dtos = entities.Select(MapToDto).ToList();
                
                return new ServiceResult<IEnumerable<CostAnalysisDto>>
                {
                    success = true,
                    data = dtos,
                    message = "Cost analyses retrieved successfully"
                };
            }
            catch (Exception ex)
            {
                return new ServiceResult<IEnumerable<CostAnalysisDto>>
                {
                    success = false,
                    message = $"Error retrieving cost analyses: {ex.Message}"
                };
            }
        }

        public async Task<ServiceResult<IEnumerable<RealTimeCostAnalysisDto>>> GetRealTimeCostAnalysisAsync()
        {
            try
            {
                // Tüm aktif yazıcıları al
                var printers = await _context.Set<PrinterEntity>()
                    .Where(p => p.IsActive)
                    .Include(p => p.TonerUsages)
                    .Include(p => p.SparePartUsages)
                    .Include(p => p.Maintenances)
                    .Include(p => p.Failures)
                    .Include(p => p.PrinterModel)
                    .ToListAsync();

                var realTimeAnalyses = new List<RealTimeCostAnalysisDto>();

                foreach (var printer in printers)
                {
                    var analysis = await CalculateRealTimeCostAnalysis(printer);
                    realTimeAnalyses.Add(analysis);
                }

                return new ServiceResult<IEnumerable<RealTimeCostAnalysisDto>>
                {
                    success = true,
                    data = realTimeAnalyses,
                    message = "Real-time cost analyses retrieved successfully"
                };
            }
            catch (Exception ex)
            {
                return new ServiceResult<IEnumerable<RealTimeCostAnalysisDto>>
                {
                    success = false,
                    message = $"Error retrieving real-time cost analyses: {ex.Message}"
                };
            }
        }
        
        public override async Task<CostAnalysisDto> AddAsync(CostAnalysisDto dto)
        {
            var entity = MapToEntityForCreate(dto);
            var result = await _repository.AddAsync(entity);
            return MapToDto(result);
        }
        
        public override async Task<CostAnalysisDto> UpdateAsync(int id, CostAnalysisDto dto)
        {
            var entity = MapToEntity(dto);
            var result = await _repository.UpdateAsync(entity);
            return result != null ? MapToDto(result) : null;
        }
        
        public override async Task DeleteAsync(int id)
        {
            await _repository.DeleteAsync(id);
        }
        
        public async Task<CostAnalysisDto> CreateAsync(CostAnalysisDto dto)
        {
            return await AddAsync(dto);
        }
        
        private CostAnalysisDto MapToDto(CostAnalysisEntity entity)
        {
            return new CostAnalysisDto
            {
                Id = entity.Id,
                PrinterId = entity.PrinterId,
                AnalysisDate = entity.AnalysisDate,
                TotalPurchaseCost = entity.TotalPurchaseCost,
                TotalTonerCost = entity.TotalTonerCost,
                TotalSparePartCost = entity.TotalSparePartCost,
                TotalMaintenanceCost = entity.TotalMaintenanceCost,
                TotalRepairCost = entity.TotalRepairCost,
                TotalOperatingCost = entity.TotalOperatingCost,
                TotalPagesPrinted = entity.TotalPagesPrinted,
                CostPerPage = entity.CostPerPage,
                CostPerMonth = entity.CostPerMonth,
                CostPerYear = entity.CostPerYear,
                MonthsInService = entity.MonthsInService,
                AmortizationCost = entity.AmortizationCost,
                EfficiencyScore = entity.EfficiencyScore,
                AnalysisNotes = entity.AnalysisNotes,
                Recommendations = entity.Recommendations,
                CreatedAt = entity.CreatedAt,
                UpdatedAt = entity.UpdatedAt ?? DateTime.UtcNow,
                // Navigation properties
                PrinterModel = entity.Printer?.PrinterModel != null 
                    ? $"{entity.Printer.PrinterModel.Brand} {entity.Printer.PrinterModel.Model}" 
                    : "Bilinmeyen Model",
                DepartmentName = GetAssignedDepartmentName(entity.Printer),
                LocationName = entity.Printer?.DepartmentOrRoom ?? "Bilinmeyen Lokasyon",

                ModelAverageCostPerPage = entity.Printer?.PrinterModel?.AverageTonerCost ?? 0,
                ModelAverageEfficiency = entity.Printer?.PrinterModel?.AverageFailureRate != null 
                    ? (1 - entity.Printer.PrinterModel.AverageFailureRate) * 100 
                    : 0
            };
        }
        
        private CostAnalysisEntity MapToEntity(CostAnalysisDto dto)
        {
            return new CostAnalysisEntity
            {
                Id = dto.Id, // Update işlemleri için Id'yi koruyoruz
                PrinterId = dto.PrinterId,
                AnalysisDate = dto.AnalysisDate,
                TotalPurchaseCost = dto.TotalPurchaseCost,
                TotalTonerCost = dto.TotalTonerCost,
                TotalSparePartCost = dto.TotalSparePartCost,
                TotalMaintenanceCost = dto.TotalMaintenanceCost,
                TotalRepairCost = dto.TotalRepairCost,
                TotalOperatingCost = dto.TotalOperatingCost,
                TotalPagesPrinted = dto.TotalPagesPrinted,
                CostPerPage = dto.CostPerPage,
                CostPerMonth = dto.CostPerMonth,
                CostPerYear = dto.CostPerYear,
                MonthsInService = dto.MonthsInService,
                AmortizationCost = dto.AmortizationCost,
                EfficiencyScore = dto.EfficiencyScore,
                AnalysisNotes = dto.AnalysisNotes,
                Recommendations = dto.Recommendations
                // CreatedAt ve UpdatedAt otomatik olarak set edilecek
            };
        }
        
        private CostAnalysisEntity MapToEntityForCreate(CostAnalysisDto dto)
        {
            return new CostAnalysisEntity
            {
                Id = 0, // Yeni entity için Id 0 olmalı
                PrinterId = dto.PrinterId,
                AnalysisDate = dto.AnalysisDate,
                TotalPurchaseCost = dto.TotalPurchaseCost,
                TotalTonerCost = dto.TotalTonerCost,
                TotalSparePartCost = dto.TotalSparePartCost,
                TotalMaintenanceCost = dto.TotalMaintenanceCost,
                TotalRepairCost = dto.TotalRepairCost,
                TotalOperatingCost = dto.TotalOperatingCost,
                TotalPagesPrinted = dto.TotalPagesPrinted,
                CostPerPage = dto.CostPerPage,
                CostPerMonth = dto.CostPerMonth,
                CostPerYear = dto.CostPerYear,
                MonthsInService = dto.MonthsInService,
                AmortizationCost = dto.AmortizationCost,
                EfficiencyScore = dto.EfficiencyScore,
                AnalysisNotes = dto.AnalysisNotes,
                Recommendations = dto.Recommendations
                // CreatedAt ve UpdatedAt otomatik olarak set edilecek
            };
        }
        
        private string GetAssignedDepartmentName(PrinterEntity? printer)
        {
            if (printer == null) return "Bilinmeyen Departman";
            
            // Get the most recent active assignment for this printer
            var activeAssignment = printer.Assignments
                .Where(a => a.Status == AssignmentStatus.Active && a.DepartmentId.HasValue)
                .OrderByDescending(a => a.StartDate)
                .FirstOrDefault();
            
            if (activeAssignment?.Department != null)
            {
                return activeAssignment.Department.Name;
            }
            
            // Fallback to directly assigned department if no active assignment
            return printer.Department?.Name ?? "Bilinmeyen Departman";
        }

        private async Task<RealTimeCostAnalysisDto> CalculateRealTimeCostAnalysis(PrinterEntity printer)
        {
            var analysis = new RealTimeCostAnalysisDto
            {
                PrinterId = printer.Id,
                PrinterSerialNumber = printer.SerialNumber,
                PrinterModel = printer.PrinterModel?.Brand + " " + printer.PrinterModel?.Model ?? "Unknown Model",
                DepartmentOrRoom = printer.DepartmentOrRoom,
                Status = printer.Status.ToString(),
                LastUpdated = DateTime.UtcNow
            };

            // 1. Toner Usage Data
            var tonerUsages = printer.TonerUsages.ToList();
            analysis.TotalTonerCost = tonerUsages.Sum(t => t.TonerCost);
            analysis.TotalPagesPrinted = tonerUsages.Sum(t => t.PagesPrinted);
            analysis.TonerUsageCount = tonerUsages.Count;
            analysis.AverageTonerCostPerPage = analysis.TotalPagesPrinted > 0 
                ? analysis.TotalTonerCost / analysis.TotalPagesPrinted 
                : 0;

            // 2. Spare Part Usage Data
            var sparePartUsages = printer.SparePartUsages.ToList();
            analysis.TotalSparePartCost = sparePartUsages.Sum(sp => sp.Cost);
            analysis.SparePartUsageCount = sparePartUsages.Count;
            analysis.AverageSparePartCostPerPage = analysis.TotalPagesPrinted > 0 
                ? analysis.TotalSparePartCost / analysis.TotalPagesPrinted 
                : 0;

            // 3. Maintenance Data
            var maintenances = printer.Maintenances.ToList();
            analysis.TotalMaintenanceCost = maintenances.Sum(m => m.Cost);
            analysis.MaintenanceCount = maintenances.Count;
            analysis.AverageMaintenanceCostPerPage = analysis.TotalPagesPrinted > 0 
                ? analysis.TotalMaintenanceCost / analysis.TotalPagesPrinted 
                : 0;

            // 4. Failure Data
            var failures = printer.Failures.ToList();
            analysis.TotalRepairCost = failures.Sum(f => f.RepairCost ?? 0);
            analysis.FailureCount = failures.Count;

            // 5. Total Operating Cost
            analysis.TotalOperatingCost = analysis.TotalTonerCost + 
                                        analysis.TotalSparePartCost + 
                                        analysis.TotalMaintenanceCost + 
                                        analysis.TotalRepairCost;

            // 6. Service Duration
            var monthsInService = (DateTime.UtcNow - printer.PurchaseDate).Days / 30.0m;
            analysis.MonthsInService = Math.Max(1, (int)monthsInService);

            // 7. Cost Per Page
            analysis.CostPerPage = analysis.TotalPagesPrinted > 0 
                ? analysis.TotalOperatingCost / analysis.TotalPagesPrinted 
                : 0;

            // 8. Monthly and Yearly Costs
            analysis.CostPerMonth = analysis.TotalOperatingCost / analysis.MonthsInService;
            analysis.CostPerYear = analysis.CostPerMonth * 12;

            // 9. Failure Rate
            analysis.AverageFailureRate = analysis.MonthsInService > 0 
                ? (analysis.FailureCount / analysis.MonthsInService) * 100 
                : 0;

            // 10. Reliability Score
            analysis.ReliabilityScore = Math.Max(0, Math.Min(100, 100 - analysis.AverageFailureRate));

            // 11. Efficiency Score (based on cost per page)
            var maxExpectedCostPerPage = 0.50m; // Sayfa başına maksimum beklenen maliyet
            if (analysis.CostPerPage > 0)
            {
                var costEfficiency = (maxExpectedCostPerPage - analysis.CostPerPage) / maxExpectedCostPerPage * 100;
                analysis.EfficiencyScore = Math.Max(0, Math.Min(100, costEfficiency));
            }
            else
            {
                analysis.EfficiencyScore = 100; // Maliyet yoksa maksimum verimlilik
            }

            // 12. Data Source Info
            analysis.HasRealData = analysis.TotalTonerCost > 0 || 
                                  analysis.TotalSparePartCost > 0 || 
                                  analysis.TotalMaintenanceCost > 0;

            return analysis;
        }
    }
} 