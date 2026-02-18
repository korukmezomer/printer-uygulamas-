using Microsoft.EntityFrameworkCore;
using Api.Core;
using Api.Features.Failure.Dtos;
using Api.Features.Failure.Entities;
using Api.Features.Failure.Repositories;
using Api.Infrastructure;

namespace Api.Features.Failure.Services
{
    public class FailureService : IFailureService
    {
        private readonly IFailureRepository _failureRepository;
        private readonly KozmetikAppDbContext _context;

        public FailureService(IFailureRepository failureRepository, KozmetikAppDbContext context)
        {
            _failureRepository = failureRepository;
            _context = context;
        }

        public async Task<Result<List<FailureDto>>> GetAllAsync()
        {
            try
            {
                var failures = await _context.Failures
                    .Include(f => f.Printer)
                    .Where(f => f.IsActive)
                    .OrderByDescending(f => f.FailureDate)
                    .ToListAsync();

                var failureDtos = failures.Select(f => new FailureDto
                {
                    Id = f.Id,
                    PrinterId = f.PrinterId,
                    Type = f.Type.ToString(),
                    Description = f.Description,
                    FailureDate = f.FailureDate,
                    ResolvedDate = f.ResolvedDate ?? DateTime.UtcNow,
                    IsRecurring = f.IsRecurring,
                    Solution = f.Solution,
                    Technician = f.Technician,
                    Company = f.Company,
                    Severity = f.Severity.ToString(),
                    Status = f.Status.ToString(),
                    RepairCost = f.RepairCost ?? 0,
                    DowntimeHours = f.DowntimeHours ?? 0,
                    ErrorCode = f.ErrorCode,
                    Notes = f.Notes,
                    CreatedAt = f.CreatedAt,
                    UpdatedAt = f.UpdatedAt ?? f.CreatedAt,
                    PrinterModel = f.Printer?.PrinterModel?.Model ?? "Bilinmeyen",
                    PrinterLocation = f.Printer?.DepartmentOrRoom ?? "Bilinmeyen",
                    ResolutionTimeHours = f.ResolvedDate.HasValue ? 
                        (int)(f.ResolvedDate.Value - f.FailureDate).TotalHours : 0,
                    DowntimeCost = (f.DowntimeHours ?? 0) * 100, // Varsayılan saatlik maliyet
                    IsResolved = f.Status == FailureStatus.Resolved,
                    RelatedSparePartsCount = 0 // Bu alan daha sonra hesaplanabilir
                }).ToList();

                return Result<List<FailureDto>>.Success(failureDtos);
            }
            catch (Exception ex)
            {
                return Result<List<FailureDto>>.Failure($"Arızalar yüklenirken hata oluştu: {ex.Message}");
            }
        }

        public async Task<Result<FailureDto>> GetByIdAsync(int id)
        {
            try
            {
                var failure = await _context.Failures
                    .Include(f => f.Printer)
                    .FirstOrDefaultAsync(f => f.Id == id && f.IsActive);

                if (failure == null)
                    return Result<FailureDto>.Failure("Arıza bulunamadı");

                var failureDto = new FailureDto
                {
                    Id = failure.Id,
                    PrinterId = failure.PrinterId,
                    Type = failure.Type.ToString(),
                    Description = failure.Description,
                    FailureDate = failure.FailureDate,
                    ResolvedDate = failure.ResolvedDate ?? DateTime.UtcNow,
                    IsRecurring = failure.IsRecurring,
                    Solution = failure.Solution,
                    Technician = failure.Technician,
                    Company = failure.Company,
                    Severity = failure.Severity.ToString(),
                    Status = failure.Status.ToString(),
                    RepairCost = failure.RepairCost ?? 0,
                    DowntimeHours = failure.DowntimeHours ?? 0,
                    ErrorCode = failure.ErrorCode,
                    Notes = failure.Notes,
                    CreatedAt = failure.CreatedAt,
                    UpdatedAt = failure.UpdatedAt ?? failure.CreatedAt,
                    PrinterModel = failure.Printer?.PrinterModel?.Model ?? "Bilinmeyen",
                    PrinterLocation = failure.Printer?.DepartmentOrRoom ?? "Bilinmeyen",
                    ResolutionTimeHours = failure.ResolvedDate.HasValue ? 
                        (int)(failure.ResolvedDate.Value - failure.FailureDate).TotalHours : 0,
                    DowntimeCost = (failure.DowntimeHours ?? 0) * 100,
                    IsResolved = failure.Status == FailureStatus.Resolved,
                    RelatedSparePartsCount = 0
                };

                return Result<FailureDto>.Success(failureDto);
            }
            catch (Exception ex)
            {
                return Result<FailureDto>.Failure($"Arıza yüklenirken hata oluştu: {ex.Message}");
            }
        }

        public async Task<Result<FailureDto>> CreateAsync(CreateFailureDto dto)
        {
            try
            {
                var failure = new FailureEntity
                {
                    PrinterId = dto.PrinterId,
                    Type = Enum.Parse<FailureType>(dto.Type),
                    Description = dto.Description,
                    FailureDate = DateTime.SpecifyKind(dto.FailureDate, DateTimeKind.Utc),
                    Severity = Enum.Parse<FailureSeverity>(dto.Severity),
                    ErrorCode = dto.ErrorCode,
                    Notes = dto.Notes,
                    Status = FailureStatus.Open,
                    IsRecurring = false
                };

                _context.Failures.Add(failure);
                await _context.SaveChangesAsync();

                return await GetByIdAsync(failure.Id);
            }
            catch (Exception ex)
            {
                return Result<FailureDto>.Failure($"Arıza oluşturulurken hata oluştu: {ex.Message}");
            }
        }

        public async Task<Result<FailureDto>> UpdateAsync(int id, UpdateFailureDto dto)
        {
            try
            {
                var failure = await _context.Failures.FindAsync(id);
                if (failure == null)
                    return Result<FailureDto>.Failure("Arıza bulunamadı");

                if (dto.Type != null) failure.Type = Enum.Parse<FailureType>(dto.Type);
                if (dto.Description != null) failure.Description = dto.Description;
                if (dto.FailureDate.HasValue) failure.FailureDate = DateTime.SpecifyKind(dto.FailureDate.Value, DateTimeKind.Utc);
                if (dto.ResolvedDate.HasValue) failure.ResolvedDate = DateTime.SpecifyKind(dto.ResolvedDate.Value, DateTimeKind.Utc);
                if (dto.IsRecurring.HasValue) failure.IsRecurring = dto.IsRecurring.Value;
                if (dto.Solution != null) failure.Solution = dto.Solution;
                if (dto.Technician != null) failure.Technician = dto.Technician;
                if (dto.Company != null) failure.Company = dto.Company;
                if (dto.Severity != null) failure.Severity = Enum.Parse<FailureSeverity>(dto.Severity);
                if (dto.Status != null) failure.Status = Enum.Parse<FailureStatus>(dto.Status);
                if (dto.RepairCost.HasValue) failure.RepairCost = dto.RepairCost.Value;
                if (dto.DowntimeHours.HasValue) failure.DowntimeHours = dto.DowntimeHours.Value;
                if (dto.ErrorCode != null) failure.ErrorCode = dto.ErrorCode;
                if (dto.Notes != null) failure.Notes = dto.Notes;

                failure.SetUpdatedAt();
                await _context.SaveChangesAsync();

                return await GetByIdAsync(failure.Id);
            }
            catch (Exception ex)
            {
                return Result<FailureDto>.Failure($"Arıza güncellenirken hata oluştu: {ex.Message}");
            }
        }

        public async Task<Result<bool>> DeleteAsync(int id)
        {
            try
            {
                var failure = await _context.Failures.FindAsync(id);
                if (failure == null)
                    return Result<bool>.Failure("Arıza bulunamadı");

                failure.IsActive = false;
                failure.SetUpdatedAt();
                await _context.SaveChangesAsync();

                return Result<bool>.Success(true);
            }
            catch (Exception ex)
            {
                return Result<bool>.Failure($"Arıza silinirken hata oluştu: {ex.Message}");
            }
        }

        public async Task<Result<FailureStatisticsDto>> GetStatisticsAsync()
        {
            try
            {
                var failures = await _context.Failures
                    .Include(f => f.Printer)
                    .Where(f => f.IsActive)
                    .ToListAsync();

                var statistics = new FailureStatisticsDto
                {
                    TotalFailures = failures.Count,
                    OpenFailures = failures.Count(f => f.Status == FailureStatus.Open),
                    ResolvedFailures = failures.Count(f => f.Status == FailureStatus.Resolved),
                    RecurringFailures = failures.Count(f => f.IsRecurring),
                    TotalRepairCost = failures.Where(f => f.RepairCost.HasValue).Sum(f => f.RepairCost.Value),
                    TotalDowntimeHours = failures.Where(f => f.DowntimeHours.HasValue).Sum(f => f.DowntimeHours.Value),
                    AverageResolutionTime = (decimal)(failures.Where(f => f.ResolvedDate.HasValue)
                        .Average(f => (f.ResolvedDate.Value - f.FailureDate).TotalHours)),
                    TypeStatistics = failures.GroupBy(f => f.Type)
                        .Select(g => new FailureTypeStatisticsDto
                        {
                            Type = g.Key.ToString(),
                            Count = g.Count(),
                            TotalCost = g.Where(f => f.RepairCost.HasValue).Sum(f => f.RepairCost.Value),
                            TotalDowntime = g.Where(f => f.DowntimeHours.HasValue).Sum(f => f.DowntimeHours.Value),
                            AverageResolutionTime = (decimal)(g.Where(f => f.ResolvedDate.HasValue)
                                .Average(f => (f.ResolvedDate.Value - f.FailureDate).TotalHours)),
                            RecurringCount = g.Count(f => f.IsRecurring)
                        }).ToList(),
                    SeverityStatistics = failures.GroupBy(f => f.Severity)
                        .Select(g => new FailureSeverityStatisticsDto
                        {
                            Severity = g.Key.ToString(),
                            Count = g.Count(),
                            TotalCost = g.Where(f => f.RepairCost.HasValue).Sum(f => f.RepairCost.Value),
                            TotalDowntime = g.Where(f => f.DowntimeHours.HasValue).Sum(f => f.DowntimeHours.Value),
                            AverageCost = (decimal)(g.Where(f => f.RepairCost.HasValue).Average(f => f.RepairCost.Value))
                        }).ToList(),
                    PrinterStatistics = failures.GroupBy(f => f.PrinterId)
                        .Select(g => new PrinterFailureStatisticsDto
                        {
                            PrinterId = g.Key,
                            PrinterModel = g.First().Printer?.PrinterModel?.Model ?? "Bilinmeyen",
                            Location = g.First().Printer?.DepartmentOrRoom ?? "Bilinmeyen",
                            FailureCount = g.Count(),
                            TotalRepairCost = g.Where(f => f.RepairCost.HasValue).Sum(f => f.RepairCost.Value),
                            TotalDowntime = g.Where(f => f.DowntimeHours.HasValue).Sum(f => f.DowntimeHours.Value),
                            AverageResolutionTime = (decimal)(g.Where(f => f.ResolvedDate.HasValue)
                                .Average(f => (f.ResolvedDate.Value - f.FailureDate).TotalHours)),
                            RecurringFailures = g.Count(f => f.IsRecurring)
                        }).ToList()
                };

                return Result<FailureStatisticsDto>.Success(statistics);
            }
            catch (Exception ex)
            {
                return Result<FailureStatisticsDto>.Failure($"İstatistikler yüklenirken hata oluştu: {ex.Message}");
            }
        }
    }
} 