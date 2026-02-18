using Api.Core;
using Api.Features.PrinterModel.Dtos;
using Api.Features.PrinterModel.Entities;
using Api.Features.PrinterModel.Repositories;
using Api.Features.Printer.Entities;
using Api.Features.TonerUsage.Entities;
using Api.Features.SparePartUsage.Entities;
using Api.Features.Maintenance.Entities;
using Api.Features.Failure.Entities;
using Api.Features.CostAnalysis.Entities;
using Api.Infrastructure;
using Microsoft.EntityFrameworkCore;

namespace Api.Features.PrinterModel.Services
{
    public class PrinterModelService : IPrinterModelService
    {
        private readonly IPrinterModelRepository _repository;
        private readonly KozmetikAppDbContext _context;

        public PrinterModelService(IPrinterModelRepository repository, KozmetikAppDbContext context)
        {
            _repository = repository;
            _context = context;
        }

        public async Task<ServiceResult<IEnumerable<PrinterModelDto>>> GetAllAsync()
        {
            try
            {
                var entities = await _repository.GetAllAsync();
                var dtos = entities.Select(MapToDto).ToList();
                
                return new ServiceResult<IEnumerable<PrinterModelDto>>
                {
                    success = true,
                    data = dtos,
                    message = "Printer models retrieved successfully"
                };
            }
            catch (Exception ex)
            {
                return new ServiceResult<IEnumerable<PrinterModelDto>>
                {
                    success = false,
                    message = $"Error retrieving printer models: {ex.Message}"
                };
            }
        }

        public async Task<ServiceResult<PrinterModelDto>> GetByIdAsync(int id)
        {
            try
            {
                var entity = await _repository.GetByIdAsync(id);
                if (entity == null)
                {
                    return new ServiceResult<PrinterModelDto>
                    {
                        success = false,
                        message = "Printer model not found"
                    };
                }

                var dto = await MapToDtoWithCalculatedMetrics(entity);
                return new ServiceResult<PrinterModelDto>
                {
                    success = true,
                    data = dto,
                    message = "Printer model retrieved successfully"
                };
            }
            catch (Exception ex)
            {
                return new ServiceResult<PrinterModelDto>
                {
                    success = false,
                    message = $"Error retrieving printer model: {ex.Message}"
                };
            }
        }

        public async Task<ServiceResult<PrinterModelDto>> CreateAsync(CreatePrinterModelDto createDto)
        {
            try
            {
                var entity = new PrinterModelEntity
                {
                    Brand = createDto.Brand,
                    Model = createDto.Model,
                    Description = createDto.Description,
                    AverageLifetimePages = createDto.AverageLifetimePages,
                    AverageTonerCost = createDto.AverageTonerCost,
                    AverageSparePartCost = createDto.AverageSparePartCost,
                    AverageFailureRate = createDto.AverageFailureRate,
                    AverageMaintenanceCost = createDto.AverageMaintenanceCost,
                    AveragePagesPerMonth = createDto.AveragePagesPerMonth,
                    IsColor = createDto.IsColor,
                    IsNetwork = createDto.IsNetwork,
                    IsWireless = createDto.IsWireless,
                    TechnicalSpecs = createDto.TechnicalSpecs,
                    IsActive = true,
                    CreatedAt = DateTime.UtcNow,
                    UpdatedAt = DateTime.UtcNow
                };

                var createdEntity = await _repository.AddAsync(entity);
                var dto = MapToDto(createdEntity);

                return new ServiceResult<PrinterModelDto>
                {
                    success = true,
                    data = dto,
                    message = "Printer model created successfully"
                };
            }
            catch (Exception ex)
            {
                return new ServiceResult<PrinterModelDto>
                {
                    success = false,
                    message = $"Error creating printer model: {ex.Message}"
                };
            }
        }

        public async Task<ServiceResult<PrinterModelDto>> UpdateAsync(int id, UpdatePrinterModelDto updateDto)
        {
            try
            {
                var entity = await _repository.GetByIdAsync(id);
                if (entity == null)
                {
                    return new ServiceResult<PrinterModelDto>
                    {
                        success = false,
                        message = "Printer model not found"
                    };
                }

                if (updateDto.Brand != null) entity.Brand = updateDto.Brand;
                if (updateDto.Model != null) entity.Model = updateDto.Model;
                if (updateDto.Description != null) entity.Description = updateDto.Description;
                if (updateDto.AverageLifetimePages.HasValue) entity.AverageLifetimePages = updateDto.AverageLifetimePages.Value;
                if (updateDto.AverageTonerCost.HasValue) entity.AverageTonerCost = updateDto.AverageTonerCost.Value;
                if (updateDto.AverageSparePartCost.HasValue) entity.AverageSparePartCost = updateDto.AverageSparePartCost.Value;
                if (updateDto.AverageFailureRate.HasValue) entity.AverageFailureRate = updateDto.AverageFailureRate.Value;
                if (updateDto.AverageMaintenanceCost.HasValue) entity.AverageMaintenanceCost = updateDto.AverageMaintenanceCost.Value;
                if (updateDto.AveragePagesPerMonth.HasValue) entity.AveragePagesPerMonth = updateDto.AveragePagesPerMonth.Value;
                if (updateDto.IsColor.HasValue) entity.IsColor = updateDto.IsColor.Value;
                if (updateDto.IsNetwork.HasValue) entity.IsNetwork = updateDto.IsNetwork.Value;
                if (updateDto.IsWireless.HasValue) entity.IsWireless = updateDto.IsWireless.Value;
                if (updateDto.TechnicalSpecs != null) entity.TechnicalSpecs = updateDto.TechnicalSpecs;
                if (updateDto.IsActive.HasValue) entity.IsActive = updateDto.IsActive.Value;
                
                entity.UpdatedAt = DateTime.UtcNow;

                var updatedEntity = await _repository.UpdateAsync(entity);
                var dto = MapToDto(updatedEntity);

                return new ServiceResult<PrinterModelDto>
                {
                    success = true,
                    data = dto,
                    message = "Printer model updated successfully"
                };
            }
            catch (Exception ex)
            {
                return new ServiceResult<PrinterModelDto>
                {
                    success = false,
                    message = $"Error updating printer model: {ex.Message}"
                };
            }
        }

        public async Task<ServiceResult<bool>> DeleteAsync(int id)
        {
            try
            {
                var entity = await _repository.GetByIdAsync(id);
                if (entity == null)
                {
                    return new ServiceResult<bool>
                    {
                        success = false,
                        message = "Printer model not found"
                    };
                }

                await _repository.DeleteAsync(id);
                return new ServiceResult<bool>
                {
                    success = true,
                    data = true,
                    message = "Printer model deleted successfully"
                };
            }
            catch (Exception ex)
            {
                return new ServiceResult<bool>
                {
                    success = false,
                    message = $"Error deleting printer model: {ex.Message}"
                };
            }
        }

        public async Task<ServiceResult<PrinterModelCostAnalysisDto>> GetCostAnalysisAsync(int id)
        {
            try
            {
                var entity = await _repository.GetByIdAsync(id);
                if (entity == null)
                {
                    return new ServiceResult<PrinterModelCostAnalysisDto>
                    {
                        success = false,
                        message = "Printer model not found"
                    };
                }

                // Bu modeldeki tüm yazıcıları al
                var printers = await _context.Set<PrinterEntity>()
                    .Where(p => p.PrinterModelId == entity.Id && p.IsActive)
                    .Include(p => p.TonerUsages)
                    .Include(p => p.SparePartUsages)
                    .Include(p => p.Maintenances)
                    .Include(p => p.Failures)
                    .ToListAsync();

                var costAnalysis = await CalculateDetailedCostAnalysis(entity, printers);
                
                return new ServiceResult<PrinterModelCostAnalysisDto>
                {
                    success = true,
                    data = costAnalysis,
                    message = "Cost analysis retrieved successfully"
                };
            }
            catch (Exception ex)
            {
                return new ServiceResult<PrinterModelCostAnalysisDto>
                {
                    success = false,
                    message = $"Error retrieving cost analysis: {ex.Message}"
                };
            }
        }

        public async Task<ServiceResult<PrinterModelCombinedAnalysisDto>> GetCombinedAnalysisAsync(int id)
        {
            try
            {
                var entity = await _repository.GetByIdAsync(id);
                if (entity == null)
                {
                    return new ServiceResult<PrinterModelCombinedAnalysisDto>
                    {
                        success = false,
                        message = "Printer model not found"
                    };
                }

                // Bu modeldeki tüm yazıcıları al
                var printers = await _context.Set<PrinterEntity>()
                    .Where(p => p.PrinterModelId == entity.Id && p.IsActive)
                    .Include(p => p.TonerUsages)
                    .Include(p => p.SparePartUsages)
                    .Include(p => p.Maintenances)
                    .Include(p => p.Failures)
                    .ToListAsync();

                Console.WriteLine($"Found {printers.Count} printers for model {entity.Brand} {entity.Model}");
                Console.WriteLine($"Total toner usages: {printers.Sum(p => p.TonerUsages.Count)}");
                Console.WriteLine($"Total spare part usages: {printers.Sum(p => p.SparePartUsages.Count)}");
                Console.WriteLine($"Total maintenances: {printers.Sum(p => p.Maintenances.Count)}");
                Console.WriteLine($"Total failures: {printers.Sum(p => p.Failures.Count)}");

                var combinedAnalysis = await CalculateCombinedAnalysis(entity, printers);
                
                return new ServiceResult<PrinterModelCombinedAnalysisDto>
                {
                    success = true,
                    data = combinedAnalysis,
                    message = "Combined analysis retrieved successfully"
                };
            }
            catch (Exception ex)
            {
                return new ServiceResult<PrinterModelCombinedAnalysisDto>
                {
                    success = false,
                    message = $"Error retrieving combined analysis: {ex.Message}"
                };
            }
        }

        private async Task<PrinterModelDto> MapToDtoWithCalculatedMetrics(PrinterModelEntity entity)
        {
            // Bu modeldeki tüm yazıcıları al
            var printers = await _context.Set<PrinterEntity>()
                .Where(p => p.PrinterModelId == entity.Id && p.IsActive)
                .Include(p => p.TonerUsages)
                .Include(p => p.SparePartUsages)
                .Include(p => p.Maintenances)
                .Include(p => p.Failures)
                .ToListAsync();

            if (!printers.Any())
            {
                return MapToDto(entity);
            }

            // Performans metriklerini hesapla
            var calculatedMetrics = await CalculatePerformanceMetrics(printers);

            return new PrinterModelDto
            {
                Id = entity.Id,
                Brand = entity.Brand,
                Model = entity.Model,
                Description = entity.Description,
                AverageLifetimePages = calculatedMetrics.AverageLifetimePages,
                AverageTonerCost = calculatedMetrics.AverageTonerCost,
                AverageSparePartCost = calculatedMetrics.AverageSparePartCost,
                AverageFailureRate = calculatedMetrics.AverageFailureRate,
                AverageMaintenanceCost = calculatedMetrics.AverageMaintenanceCost,
                AveragePagesPerMonth = calculatedMetrics.AveragePagesPerMonth,
                IsColor = entity.IsColor,
                IsNetwork = entity.IsNetwork,
                IsWireless = entity.IsWireless,
                TechnicalSpecs = entity.TechnicalSpecs,
                IsActive = entity.IsActive,
                CreatedAt = entity.CreatedAt,
                UpdatedAt = entity.UpdatedAt ?? entity.CreatedAt,
                PrinterCount = printers.Count,
                TotalCostPerPage = calculatedMetrics.TotalCostPerPage,
                ReliabilityScore = calculatedMetrics.ReliabilityScore,
                CostEfficiencyScore = calculatedMetrics.CostEfficiencyScore
            };
        }

        private async Task<PrinterModelCostAnalysisDto> CalculateDetailedCostAnalysis(PrinterModelEntity entity, List<PrinterEntity> printers)
        {
            var analysis = new PrinterModelCostAnalysisDto
            {
                Id = entity.Id,
                Brand = entity.Brand,
                Model = entity.Model,
                PrinterCount = printers.Count
            };

            if (!printers.Any())
            {
                return analysis;
            }

            // Toner maliyeti analizi - TonerUsage tablosundan
            var allTonerUsages = printers.SelectMany(p => p.TonerUsages).ToList();
            analysis.TotalTonerCost = allTonerUsages.Sum(t => t.TonerCost);
            analysis.TotalTonerPages = allTonerUsages.Sum(t => t.PagesPrinted);
            analysis.TonerUsageCount = allTonerUsages.Count;
            analysis.AverageTonerCostPerPage = analysis.TotalTonerPages > 0 
                ? analysis.TotalTonerCost / analysis.TotalTonerPages 
                : 0;

            // Yedek parça maliyeti analizi - SparePartUsage tablosundan
            var allSparePartUsages = printers.SelectMany(p => p.SparePartUsages).ToList();
            analysis.TotalSparePartCost = allSparePartUsages.Sum(sp => sp.Cost);
            analysis.TotalSparePartPages = allSparePartUsages.Sum(sp => sp.PagesPrinted ?? 0);
            analysis.SparePartUsageCount = allSparePartUsages.Count;
            analysis.AverageSparePartCostPerPage = analysis.TotalSparePartPages > 0 
                ? analysis.TotalSparePartCost / analysis.TotalSparePartPages 
                : 0;

            // Bakım maliyeti analizi - Maintenance tablosundan
            var allMaintenances = printers.SelectMany(p => p.Maintenances).ToList();
            analysis.TotalMaintenanceCost = allMaintenances.Sum(m => m.Cost);
            analysis.MaintenanceCount = allMaintenances.Count;
            
            // Bakım için sayfa hesaplama (bakım tarihinden önceki 30 gün)
            var maintenancePages = new List<int>();
            foreach (var maintenance in allMaintenances)
            {
                var maintenanceDate = maintenance.MaintenanceDate;
                var startDate = maintenanceDate.AddDays(-30);
                var endDate = maintenanceDate.AddDays(30);
                
                var pagesInPeriod = printers
                    .SelectMany(p => p.TonerUsages)
                    .Where(t => t.InstallationDate >= startDate && t.InstallationDate <= endDate)
                    .Sum(t => t.PagesPrinted);
                
                maintenancePages.Add(pagesInPeriod);
            }
            analysis.TotalMaintenancePages = maintenancePages.Sum();
            analysis.AverageMaintenanceCostPerPage = analysis.TotalMaintenancePages > 0 
                ? analysis.TotalMaintenanceCost / analysis.TotalMaintenancePages 
                : 0;

            // Arıza analizi - Failure tablosundan
            var allFailures = printers.SelectMany(p => p.Failures).ToList();
            analysis.TotalFailures = allFailures.Count;
            
            var totalPrinterMonths = printers.Sum(p => 
            {
                var days = (DateTime.UtcNow - p.PurchaseDate).Days;
                return Math.Max(1, days / 30.0m);
            });
            
            analysis.AverageFailureRate = totalPrinterMonths > 0 
                ? (analysis.TotalFailures / totalPrinterMonths) * 100 
                : 0;
            
            analysis.ReliabilityScore = Math.Max(0, Math.Min(100, 100 - analysis.AverageFailureRate));

            // Genel metrikler - Toplam maliyet hesaplama
            analysis.TotalCostPerPage = analysis.AverageTonerCostPerPage + 
                                      analysis.AverageSparePartCostPerPage + 
                                      analysis.AverageMaintenanceCostPerPage;

            // Maliyet verimliliği skoru
            var maxExpectedCostPerPage = 0.50m;
            if (analysis.TotalCostPerPage > 0)
            {
                var costEfficiency = (maxExpectedCostPerPage - analysis.TotalCostPerPage) / maxExpectedCostPerPage * 100;
                analysis.CostEfficiencyScore = Math.Max(0, Math.Min(100, costEfficiency));
            }
            else
            {
                analysis.CostEfficiencyScore = 100;
            }

            // Aylık ortalama sayfa - Son 12 ayın toner kullanım verilerinden
            var twelveMonthsAgo = DateTime.UtcNow.AddMonths(-12);
            var recentPages = allTonerUsages
                .Where(t => t.InstallationDate >= twelveMonthsAgo)
                .Sum(t => t.PagesPrinted);
            analysis.AveragePagesPerMonth = recentPages / 12;

            // Ortalama ömür - Yazıcıların toplam sayfa sayısından
            analysis.AverageLifetimePages = printers.Sum(p => p.TotalPagesPrinted) / printers.Count;

            // Aylık maliyet dağılımı (son 12 ay)
            analysis.MonthlyCosts = await CalculateMonthlyCosts(printers);

            return analysis;
        }

        private async Task<PrinterModelCombinedAnalysisDto> CalculateCombinedAnalysis(PrinterModelEntity entity, List<PrinterEntity> printers)
        {
            var analysis = new PrinterModelCombinedAnalysisDto
            {
                Id = entity.Id,
                Brand = entity.Brand,
                Model = entity.Model,
                PrinterCount = printers.Count,
                LastUpdated = DateTime.UtcNow
            };

            if (!printers.Any())
            {
                return analysis;
            }

            // 1. Toner Usage Data (from TonerUsage table)
            var allTonerUsages = printers.SelectMany(p => p.TonerUsages).ToList();
            analysis.TotalTonerCost = allTonerUsages.Sum(t => t.TonerCost);
            analysis.TotalTonerPages = allTonerUsages.Sum(t => t.PagesPrinted);
            analysis.TonerUsageCount = allTonerUsages.Count;
            analysis.AverageTonerCostPerPage = analysis.TotalTonerPages > 0 
                ? analysis.TotalTonerCost / analysis.TotalTonerPages 
                : 0;

            Console.WriteLine($"Toner Analysis: Total Cost={analysis.TotalTonerCost}, Total Pages={analysis.TotalTonerPages}, Count={analysis.TonerUsageCount}, Avg Cost Per Page={analysis.AverageTonerCostPerPage}");

            // 2. Spare Part Usage Data (from SparePartUsage table)
            var allSparePartUsages = printers.SelectMany(p => p.SparePartUsages).ToList();
            analysis.TotalSparePartCost = allSparePartUsages.Sum(sp => sp.Cost);
            analysis.TotalSparePartPages = allSparePartUsages.Sum(sp => sp.PagesPrinted ?? 0);
            analysis.SparePartUsageCount = allSparePartUsages.Count;
            analysis.AverageSparePartCostPerPage = analysis.TotalSparePartPages > 0 
                ? analysis.TotalSparePartCost / analysis.TotalSparePartPages 
                : 0;

            Console.WriteLine($"Spare Part Analysis: Total Cost={analysis.TotalSparePartCost}, Total Pages={analysis.TotalSparePartPages}, Count={analysis.SparePartUsageCount}, Avg Cost Per Page={analysis.AverageSparePartCostPerPage}");

            // 3. Maintenance Data (from Maintenance table)
            var allMaintenances = printers.SelectMany(p => p.Maintenances).ToList();
            analysis.TotalMaintenanceCost = allMaintenances.Sum(m => m.Cost);
            analysis.MaintenanceCount = allMaintenances.Count;
            
            // Bakım için sayfa hesaplama
            var maintenancePages = new List<int>();
            foreach (var maintenance in allMaintenances)
            {
                var maintenanceDate = maintenance.MaintenanceDate;
                var startDate = maintenanceDate.AddDays(-30);
                var endDate = maintenanceDate.AddDays(30);
                
                var pagesInPeriod = printers
                    .SelectMany(p => p.TonerUsages)
                    .Where(t => t.InstallationDate >= startDate && t.InstallationDate <= endDate)
                    .Sum(t => t.PagesPrinted);
                
                maintenancePages.Add(pagesInPeriod);
            }
            analysis.TotalMaintenancePages = maintenancePages.Sum();
            analysis.AverageMaintenanceCostPerPage = analysis.TotalMaintenancePages > 0 
                ? analysis.TotalMaintenanceCost / analysis.TotalMaintenancePages 
                : 0;

            // 4. Failure Data (from Failure table)
            var allFailures = printers.SelectMany(p => p.Failures).ToList();
            analysis.TotalFailures = allFailures.Count;
            
            var totalPrinterMonths = printers.Sum(p => 
            {
                var days = (DateTime.UtcNow - p.PurchaseDate).Days;
                return Math.Max(1, days / 30.0m);
            });
            
            analysis.AverageFailureRate = totalPrinterMonths > 0 
                ? (analysis.TotalFailures / totalPrinterMonths) * 100 
                : 0;
            
            analysis.ReliabilityScore = Math.Max(0, Math.Min(100, 100 - analysis.AverageFailureRate));

            // 5. Cost Analysis Data (from CostAnalysis table)
            var costAnalyses = printers.SelectMany(p => p.CostAnalyses).ToList();
            if (costAnalyses.Any())
            {
                analysis.TotalPurchaseCost = costAnalyses.Sum(ca => ca.TotalPurchaseCost);
                analysis.TotalOperatingCost = costAnalyses.Sum(ca => ca.TotalOperatingCost);
                analysis.CostPerPage = costAnalyses.Average(ca => ca.CostPerPage);
                analysis.CostPerMonth = costAnalyses.Average(ca => ca.CostPerMonth);
                analysis.CostPerYear = costAnalyses.Average(ca => ca.CostPerYear);
                analysis.EfficiencyScore = costAnalyses.Average(ca => ca.EfficiencyScore);
            }

            // 6. Combined Metrics
            analysis.TotalCostPerPage = analysis.AverageTonerCostPerPage + 
                                      analysis.AverageSparePartCostPerPage + 
                                      analysis.AverageMaintenanceCostPerPage;

            // Maliyet verimliliği skoru
            var maxExpectedCostPerPage = 0.50m;
            if (analysis.TotalCostPerPage > 0)
            {
                var costEfficiency = (maxExpectedCostPerPage - analysis.TotalCostPerPage) / maxExpectedCostPerPage * 100;
                analysis.CostEfficiencyScore = Math.Max(0, Math.Min(100, costEfficiency));
            }
            else
            {
                analysis.CostEfficiencyScore = 100;
            }

            // Aylık ortalama sayfa
            var twelveMonthsAgo = DateTime.UtcNow.AddMonths(-12);
            var recentPages = allTonerUsages
                .Where(t => t.InstallationDate >= twelveMonthsAgo)
                .Sum(t => t.PagesPrinted);
            analysis.AveragePagesPerMonth = recentPages / 12;

            // Ortalama ömür
            analysis.AverageLifetimePages = printers.Sum(p => p.TotalPagesPrinted) / printers.Count;

            // Aylık maliyet dağılımı
            analysis.MonthlyCosts = await CalculateMonthlyCosts(printers);

            return analysis;
        }

        private async Task<List<MonthlyCostData>> CalculateMonthlyCosts(List<PrinterEntity> printers)
        {
            var monthlyCosts = new List<MonthlyCostData>();
            var currentDate = DateTime.UtcNow;

            for (int i = 11; i >= 0; i--)
            {
                var monthStart = currentDate.AddMonths(-i).Date.AddDays(1 - currentDate.AddMonths(-i).Day);
                var monthEnd = monthStart.AddMonths(1).AddDays(-1);
                var monthName = monthStart.ToString("MMMM yyyy", new System.Globalization.CultureInfo("tr-TR"));

                var tonerCost = printers
                    .SelectMany(p => p.TonerUsages)
                    .Where(t => t.InstallationDate >= monthStart && t.InstallationDate <= monthEnd)
                    .Sum(t => t.TonerCost);

                var sparePartCost = printers
                    .SelectMany(p => p.SparePartUsages)
                    .Where(sp => sp.InstallDate >= monthStart && sp.InstallDate <= monthEnd)
                    .Sum(sp => sp.Cost);

                var maintenanceCost = printers
                    .SelectMany(p => p.Maintenances)
                    .Where(m => m.MaintenanceDate >= monthStart && m.MaintenanceDate <= monthEnd)
                    .Sum(m => m.Cost);

                var pagesPrinted = printers
                    .SelectMany(p => p.TonerUsages)
                    .Where(t => t.InstallationDate >= monthStart && t.InstallationDate <= monthEnd)
                    .Sum(t => t.PagesPrinted);

                var totalCost = tonerCost + sparePartCost + maintenanceCost;
                var costPerPage = pagesPrinted > 0 ? totalCost / pagesPrinted : 0;

                monthlyCosts.Add(new MonthlyCostData
                {
                    Month = monthName,
                    TonerCost = tonerCost,
                    SparePartCost = sparePartCost,
                    MaintenanceCost = maintenanceCost,
                    PagesPrinted = pagesPrinted,
                    TotalCost = totalCost,
                    CostPerPage = costPerPage
                });
            }

            return monthlyCosts;
        }

        private async Task<CalculatedMetrics> CalculatePerformanceMetrics(List<PrinterEntity> printers)
        {
            var metrics = new CalculatedMetrics();

            if (!printers.Any())
            {
                return metrics;
            }

            try
            {
                var activePrinters = printers.Where(p => p.Status == PrinterStatus.Active).ToList();
                var totalPagesPrinted = printers.Sum(p => p.TotalPagesPrinted);

                // Ortalama ömür (sayfa) - sadece aktif yazıcılar için
                if (activePrinters.Any())
                {
                    metrics.AverageLifetimePages = totalPagesPrinted / activePrinters.Count;
                }

                // Aylık sayfa hesaplama (son 12 ay)
                var twelveMonthsAgo = DateTime.UtcNow.AddMonths(-12);
                var recentPages = printers.Sum(p => p.TonerUsages
                    .Where(t => t.InstallationDate >= twelveMonthsAgo)
                    .Sum(t => t.PagesPrinted));
                metrics.AveragePagesPerMonth = recentPages / 12;

                // Toner maliyeti hesaplama (sayfa başına)
                var totalTonerCost = printers.Sum(p => p.TonerUsages.Sum(t => t.TonerCost));
                var totalTonerPages = printers.Sum(p => p.TonerUsages.Sum(t => t.PagesPrinted));
                metrics.AverageTonerCost = totalTonerPages > 0 ? totalTonerCost / totalTonerPages : 0;

                // Yedek parça maliyeti hesaplama (sayfa başına)
                var totalSparePartCost = printers.Sum(p => p.SparePartUsages.Sum(sp => sp.Cost));
                var totalSparePartPages = printers.Sum(p => p.SparePartUsages.Sum(sp => sp.PagesPrinted ?? 0));
                metrics.AverageSparePartCost = totalSparePartPages > 0 ? totalSparePartCost / totalSparePartPages : 0;

                // Bakım maliyeti hesaplama (sayfa başına)
                var totalMaintenanceCost = printers.Sum(p => p.Maintenances.Sum(m => m.Cost));
                var totalMaintenancePages = printers.Sum(p => p.Maintenances.Sum(m => 
                    p.TonerUsages.Where(t => t.InstallationDate >= m.MaintenanceDate.AddDays(-30) && 
                                            t.InstallationDate <= m.MaintenanceDate.AddDays(30))
                    .Sum(t => t.PagesPrinted)));
                metrics.AverageMaintenanceCost = totalMaintenancePages > 0 ? totalMaintenanceCost / totalMaintenancePages : 0;

                // Arıza oranı hesaplama (ay başına arıza sayısı)
                var totalFailures = printers.Sum(p => p.Failures.Count);
                var totalPrinterMonths = printers.Sum(p => 
                {
                    var days = (DateTime.UtcNow - p.PurchaseDate).Days;
                    return Math.Max(1, days / 30.0m);
                });
                
                if (totalPrinterMonths > 0)
                {
                    metrics.AverageFailureRate = (totalFailures / totalPrinterMonths) * 100;
                }
                else
                {
                    metrics.AverageFailureRate = 0;
                }

                // Toplam sayfa başına maliyet
                metrics.TotalCostPerPage = metrics.AverageTonerCost + metrics.AverageSparePartCost + metrics.AverageMaintenanceCost;

                // Güvenilirlik skoru (100 - arıza oranı, maksimum 100)
                metrics.ReliabilityScore = Math.Max(0, Math.Min(100, 100 - metrics.AverageFailureRate));

                // Maliyet verimliliği skoru (düşük maliyet = yüksek skor)
                var maxExpectedCostPerPage = 0.50m; // Sayfa başına maksimum beklenen maliyet
                if (metrics.TotalCostPerPage > 0)
                {
                    var costEfficiency = (maxExpectedCostPerPage - metrics.TotalCostPerPage) / maxExpectedCostPerPage * 100;
                    metrics.CostEfficiencyScore = Math.Max(0, Math.Min(100, costEfficiency));
                }
                else
                {
                    metrics.CostEfficiencyScore = 100; // Maliyet yoksa maksimum verimlilik
                }
            }
            catch (Exception ex)
            {
                // Hata durumunda varsayılan değerleri kullan
                Console.WriteLine($"Error calculating metrics: {ex.Message}");
            }

            return metrics;
        }

        private static PrinterModelDto MapToDto(PrinterModelEntity entity)
        {
            var totalCost = entity.AverageTonerCost + entity.AverageSparePartCost;
            var costEfficiencyScore = entity.AveragePagesPerMonth > 0 
                ? 100 - (totalCost / entity.AveragePagesPerMonth)
                : 100; // Eğer aylık sayfa 0 ise maksimum verimlilik

            return new PrinterModelDto
            {
                Id = entity.Id,
                Brand = entity.Brand,
                Model = entity.Model,
                Description = entity.Description,
                AverageLifetimePages = entity.AverageLifetimePages,
                AverageTonerCost = entity.AverageTonerCost,
                AverageSparePartCost = entity.AverageSparePartCost,
                AverageFailureRate = entity.AverageFailureRate,
                AverageMaintenanceCost = entity.AverageMaintenanceCost,
                AveragePagesPerMonth = entity.AveragePagesPerMonth,
                IsColor = entity.IsColor,
                IsNetwork = entity.IsNetwork,
                IsWireless = entity.IsWireless,
                TechnicalSpecs = entity.TechnicalSpecs,
                IsActive = entity.IsActive,
                CreatedAt = entity.CreatedAt,
                UpdatedAt = entity.UpdatedAt ?? entity.CreatedAt,
                PrinterCount = entity.Printers?.Count ?? 0,
                TotalCostPerPage = totalCost,
                ReliabilityScore = 100 - entity.AverageFailureRate,
                CostEfficiencyScore = costEfficiencyScore
            };
        }

        private class CalculatedMetrics
        {
            public int AverageLifetimePages { get; set; }
            public decimal AverageTonerCost { get; set; }
            public decimal AverageSparePartCost { get; set; }
            public decimal AverageFailureRate { get; set; }
            public decimal AverageMaintenanceCost { get; set; }
            public int AveragePagesPerMonth { get; set; }
            public decimal TotalCostPerPage { get; set; }
            public decimal ReliabilityScore { get; set; }
            public decimal CostEfficiencyScore { get; set; }
        }
    }
} 