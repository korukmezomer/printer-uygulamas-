using Api.Core;
using Api.Features.Maintenance.Dtos;
using Api.Features.Maintenance.Entities;
using Api.Features.Maintenance.Repositories;
using Microsoft.EntityFrameworkCore;

namespace Api.Features.Maintenance.Services
{
    public class MaintenanceService : IMaintenanceService
    {
        private readonly IMaintenanceRepository _repository;
        private readonly KozmetikAppDbContext _context;

        public MaintenanceService(IMaintenanceRepository repository, KozmetikAppDbContext context)
        {
            _repository = repository;
            _context = context;
        }

        public async Task<Result<List<MaintenanceDto>>> GetAllAsync()
        {
            try
            {
                var maintenanceRecords = await _context.Maintenances
                    .Include(m => m.Printer)
                        .ThenInclude(p => p.PrinterModel)
                    .Where(m => m.IsActive)
                    .OrderByDescending(m => m.MaintenanceDate)
                    .ToListAsync();

                var maintenanceDtos = maintenanceRecords.Select(MapToDto).ToList();
                return Result<List<MaintenanceDto>>.SuccessResult(maintenanceDtos);
            }
            catch (Exception ex)
            {
                return Result<List<MaintenanceDto>>.FailureResult($"Bakım kayıtları getirilirken hata oluştu: {ex.Message}");
            }
        }

        public async Task<Result<MaintenanceDto>> GetByIdAsync(int id)
        {
            try
            {
                var maintenance = await _context.Maintenances
                    .Include(m => m.Printer)
                        .ThenInclude(p => p.PrinterModel)
                    .FirstOrDefaultAsync(m => m.Id == id && m.IsActive);

                if (maintenance == null)
                    return Result<MaintenanceDto>.FailureResult("Bakım kaydı bulunamadı");

                var maintenanceDto = MapToDto(maintenance);
                return Result<MaintenanceDto>.SuccessResult(maintenanceDto);
            }
            catch (Exception ex)
            {
                return Result<MaintenanceDto>.FailureResult($"Bakım kaydı getirilirken hata oluştu: {ex.Message}");
            }
        }

        public async Task<Result<MaintenanceDto>> CreateAsync(CreateMaintenanceDto createMaintenanceDto)
        {
            try
            {
                var maintenance = new MaintenanceEntity
                {
                    PrinterId = createMaintenanceDto.PrinterId,
                    Type = Enum.Parse<MaintenanceType>(createMaintenanceDto.Type),
                    Description = createMaintenanceDto.Description,
                    MaintenanceDate = DateTime.SpecifyKind(createMaintenanceDto.MaintenanceDate, DateTimeKind.Utc),
                    Cost = createMaintenanceDto.Cost,
                    Technician = createMaintenanceDto.Technician,
                    Company = createMaintenanceDto.Company,
                    Status = Enum.Parse<MaintenanceStatus>(createMaintenanceDto.Status),
                    NextMaintenanceDate = createMaintenanceDto.NextMaintenanceDate.HasValue 
                        ? DateTime.SpecifyKind(createMaintenanceDto.NextMaintenanceDate.Value, DateTimeKind.Utc) 
                        : null,
                    Notes = createMaintenanceDto.Notes
                };

                await _repository.AddAsync(maintenance);
                await _repository.SaveChangesAsync();

                var maintenanceDto = MapToDto(maintenance);
                return Result<MaintenanceDto>.SuccessResult(maintenanceDto);
            }
            catch (Exception ex)
            {
                return Result<MaintenanceDto>.FailureResult($"Bakım kaydı oluşturulurken hata oluştu: {ex.Message}");
            }
        }

        public async Task<Result<MaintenanceDto>> UpdateAsync(int id, UpdateMaintenanceDto updateMaintenanceDto)
        {
            try
            {
                var maintenance = await _repository.GetByIdAsync(id);
                if (maintenance == null)
                    return Result<MaintenanceDto>.FailureResult("Bakım kaydı bulunamadı");

                if (!string.IsNullOrEmpty(updateMaintenanceDto.Type))
                    maintenance.Type = Enum.Parse<MaintenanceType>(updateMaintenanceDto.Type);
                if (!string.IsNullOrEmpty(updateMaintenanceDto.Description))
                    maintenance.Description = updateMaintenanceDto.Description;
                if (updateMaintenanceDto.MaintenanceDate.HasValue)
                    maintenance.MaintenanceDate = DateTime.SpecifyKind(updateMaintenanceDto.MaintenanceDate.Value, DateTimeKind.Utc);
                if (updateMaintenanceDto.Cost.HasValue)
                    maintenance.Cost = updateMaintenanceDto.Cost.Value;
                if (!string.IsNullOrEmpty(updateMaintenanceDto.Technician))
                    maintenance.Technician = updateMaintenanceDto.Technician;
                if (!string.IsNullOrEmpty(updateMaintenanceDto.Company))
                    maintenance.Company = updateMaintenanceDto.Company;
                if (!string.IsNullOrEmpty(updateMaintenanceDto.Status))
                    maintenance.Status = Enum.Parse<MaintenanceStatus>(updateMaintenanceDto.Status);
                if (updateMaintenanceDto.NextMaintenanceDate.HasValue)
                    maintenance.NextMaintenanceDate = DateTime.SpecifyKind(updateMaintenanceDto.NextMaintenanceDate.Value, DateTimeKind.Utc);
                if (!string.IsNullOrEmpty(updateMaintenanceDto.Notes))
                    maintenance.Notes = updateMaintenanceDto.Notes;

                maintenance.SetUpdatedAt();
                _repository.Update(maintenance);
                await _repository.SaveChangesAsync();

                var maintenanceDto = MapToDto(maintenance);
                return Result<MaintenanceDto>.SuccessResult(maintenanceDto);
            }
            catch (Exception ex)
            {
                return Result<MaintenanceDto>.FailureResult($"Bakım kaydı güncellenirken hata oluştu: {ex.Message}");
            }
        }

        public async Task<Result<bool>> DeleteAsync(int id)
        {
            try
            {
                var maintenance = await _repository.GetByIdAsync(id);
                if (maintenance == null)
                    return Result<bool>.FailureResult("Bakım kaydı bulunamadı");

                _repository.Delete(maintenance);
                await _repository.SaveChangesAsync();
                return Result<bool>.SuccessResult(true);
            }
            catch (Exception ex)
            {
                return Result<bool>.FailureResult($"Bakım kaydı silinirken hata oluştu: {ex.Message}");
            }
        }

        public async Task<Result<MaintenanceStatisticsDto>> GetStatisticsAsync()
        {
            try
            {
                var maintenanceRecords = await _context.Maintenances
                    .Include(m => m.Printer)
                    .Where(m => m.IsActive)
                    .ToListAsync();

                var statistics = new MaintenanceStatisticsDto
                {
                    TotalMaintenance = maintenanceRecords.Count,
                    CompletedMaintenance = maintenanceRecords.Count(m => m.Status == MaintenanceStatus.Completed),
                    ScheduledMaintenance = maintenanceRecords.Count(m => m.Status == MaintenanceStatus.Scheduled),
                    OverdueMaintenance = maintenanceRecords.Count(m => m.Status == MaintenanceStatus.Scheduled && m.MaintenanceDate < DateTime.UtcNow),
                    TotalCost = maintenanceRecords.Sum(m => m.Cost),
                    AverageCost = maintenanceRecords.Any() ? maintenanceRecords.Average(m => m.Cost) : 0
                };

                // Tür istatistikleri
                var typeStats = maintenanceRecords
                    .GroupBy(m => m.Type)
                    .Select(g => new MaintenanceTypeStatisticsDto
                    {
                        Type = g.Key.ToString(),
                        Count = g.Count(),
                        TotalCost = g.Sum(m => m.Cost),
                        AverageCost = g.Average(m => m.Cost)
                    })
                    .ToList();

                // Teknisyen istatistikleri
                var technicianStats = maintenanceRecords
                    .Where(m => !string.IsNullOrEmpty(m.Technician))
                    .GroupBy(m => m.Technician)
                    .Select(g => new MaintenanceTechnicianStatisticsDto
                    {
                        Technician = g.Key!,
                        Count = g.Count(),
                        TotalCost = g.Sum(m => m.Cost),
                        AverageCost = g.Average(m => m.Cost)
                    })
                    .ToList();

                statistics.TypeStatistics = typeStats;
                statistics.TechnicianStatistics = technicianStats;

                return Result<MaintenanceStatisticsDto>.SuccessResult(statistics);
            }
            catch (Exception ex)
            {
                return Result<MaintenanceStatisticsDto>.FailureResult($"İstatistikler getirilirken hata oluştu: {ex.Message}");
            }
        }

        private MaintenanceDto MapToDto(MaintenanceEntity maintenance)
        {
            return new MaintenanceDto
            {
                Id = maintenance.Id,
                PrinterId = maintenance.PrinterId,
                Type = maintenance.Type.ToString(),
                Description = maintenance.Description,
                MaintenanceDate = maintenance.MaintenanceDate,
                Cost = maintenance.Cost,
                Technician = maintenance.Technician,
                Company = maintenance.Company,
                Status = maintenance.Status.ToString(),
                NextMaintenanceDate = maintenance.NextMaintenanceDate,
                Notes = maintenance.Notes,
                CreatedAt = maintenance.CreatedAt,
                UpdatedAt = maintenance.UpdatedAt ?? maintenance.CreatedAt,
                PrinterModel = maintenance.Printer?.PrinterModel?.Model,
                PrinterBrand = maintenance.Printer?.PrinterModel?.Brand,
                PrinterSerialNumber = maintenance.Printer?.SerialNumber,
                DaysSinceMaintenance = (int)(DateTime.UtcNow - maintenance.MaintenanceDate).TotalDays,
                IsOverdue = maintenance.Status == MaintenanceStatus.Scheduled && maintenance.MaintenanceDate < DateTime.UtcNow,
                
                // Yazıcı bilgileri
                SerialNumber = maintenance.Printer?.SerialNumber,
                PrinterModelBrand = maintenance.Printer?.PrinterModel?.Brand,
                PrinterModelModel = maintenance.Printer?.PrinterModel?.Model,
                TotalPagesPrinted = maintenance.Printer?.TotalPagesPrinted,
                LastMaintenanceDate = maintenance.Printer?.LastMaintenanceDate,
                PrinterModelIsColor = maintenance.Printer?.PrinterModel?.IsColor,
                PrinterModelIsNetwork = maintenance.Printer?.PrinterModel?.IsNetwork,
                PrinterModelIsWireless = maintenance.Printer?.PrinterModel?.IsWireless,
                PrinterModelDescription = maintenance.Printer?.PrinterModel?.Description
            };
        }
    }
} 