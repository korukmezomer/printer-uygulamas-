using Api.Core;
using Api.Features.Printer.Dtos;
using Api.Features.Printer.Entities;
using Api.Features.Printer.Repositories;
using Microsoft.EntityFrameworkCore;

namespace Api.Features.Printer.Services
{
    public class PrinterService : IPrinterService
    {
        private readonly IPrinterRepository _repository;

        public PrinterService(IPrinterRepository repository)
        {
            _repository = repository;
        }

        public async Task<Result<List<PrinterDto>>> GetAllAsync()
        {
            try
            {
                var printers = await _repository.GetAllAsync();
                var printerDtos = printers.Select(MapToDto).ToList();
                return Result<List<PrinterDto>>.SuccessResult(printerDtos);
            }
            catch (Exception ex)
            {
                return Result<List<PrinterDto>>.FailureResult($"Yazıcılar getirilirken hata oluştu: {ex.Message}");
            }
        }

        public async Task<Result<List<PrinterDto>>> GetUnassignedAsync()
        {
            try
            {
                var unassignedPrinters = await _repository.GetUnassignedAsync();
                var printerDtos = unassignedPrinters.Select(MapToDto).ToList();
                return Result<List<PrinterDto>>.SuccessResult(printerDtos);
            }
            catch (Exception ex)
            {
                return Result<List<PrinterDto>>.FailureResult($"Atanmamış yazıcılar getirilirken hata oluştu: {ex.Message}");
            }
        }

        public async Task<Result<PrinterDto>> GetByIdAsync(int id)
        {
            try
            {
                var printer = await _repository.GetByIdAsync(id);
                if (printer == null)
                    return Result<PrinterDto>.FailureResult("Yazıcı bulunamadı");

                var printerDto = MapToDto(printer);
                return Result<PrinterDto>.SuccessResult(printerDto);
            }
            catch (Exception ex)
            {
                return Result<PrinterDto>.FailureResult($"Yazıcı getirilirken hata oluştu: {ex.Message}");
            }
        }

        public async Task<Result<PrinterDto>> CreateAsync(CreatePrinterDto createPrinterDto)
        {
            try
            {
                // Seri numarası kontrolü
                var existingPrinter = await _repository.GetBySerialNumberAsync(createPrinterDto.SerialNumber);
                if (existingPrinter != null)
                    return Result<PrinterDto>.FailureResult("Bu seri numarasına sahip bir yazıcı zaten mevcut");

                var printer = new PrinterEntity
                {
                    SerialNumber = createPrinterDto.SerialNumber,
                    DepartmentOrRoom = createPrinterDto.DepartmentOrRoom,
                    Quantity = createPrinterDto.Quantity,
                    Status = PrinterStatus.Active,
                    PurchaseDate = DateTime.SpecifyKind(createPrinterDto.PurchaseDate, DateTimeKind.Utc),
                    PurchasePrice = createPrinterDto.PurchasePrice,
                    LastMaintenanceDate = DateTime.UtcNow,
                    Notes = createPrinterDto.Notes,
                    TotalPagesPrinted = 0,
                    PrinterModelId = createPrinterDto.PrinterModelId,
                    SupplierId = createPrinterDto.SupplierId,

                    DepartmentId = createPrinterDto.DepartmentId
                };

                await _repository.AddAsync(printer);
                await _repository.SaveChangesAsync();
                
                var printerDto = MapToDto(printer);
                return Result<PrinterDto>.SuccessResult(printerDto);
            }
            catch (Exception ex)
            {
                return Result<PrinterDto>.FailureResult($"Yazıcı oluşturulurken hata oluştu: {ex.Message}");
            }
        }

        public async Task<Result<PrinterDto>> UpdateAsync(int id, UpdatePrinterDto updatePrinterDto)
        {
            try
            {
                var printer = await _repository.GetByIdAsync(id);
                if (printer == null)
                    return Result<PrinterDto>.FailureResult("Yazıcı bulunamadı");

                // Seri numarası değişikliği varsa kontrol et
                if (!string.IsNullOrEmpty(updatePrinterDto.SerialNumber) && 
                    updatePrinterDto.SerialNumber != printer.SerialNumber)
                {
                    var existingPrinter = await _repository.GetBySerialNumberAsync(updatePrinterDto.SerialNumber);
                    if (existingPrinter != null)
                        return Result<PrinterDto>.FailureResult("Bu seri numarasına sahip bir yazıcı zaten mevcut");
                }

                // Güncelleme
                if (!string.IsNullOrEmpty(updatePrinterDto.SerialNumber))
                    printer.SerialNumber = updatePrinterDto.SerialNumber;
                if (!string.IsNullOrEmpty(updatePrinterDto.DepartmentOrRoom))
                    printer.DepartmentOrRoom = updatePrinterDto.DepartmentOrRoom;
                if (updatePrinterDto.Quantity.HasValue)
                    printer.Quantity = updatePrinterDto.Quantity.Value;
                if (!string.IsNullOrEmpty(updatePrinterDto.Status))
                    printer.Status = Enum.Parse<PrinterStatus>(updatePrinterDto.Status);
                if (updatePrinterDto.PurchaseDate.HasValue)
                    printer.PurchaseDate = DateTime.SpecifyKind(updatePrinterDto.PurchaseDate.Value, DateTimeKind.Utc);
                if (updatePrinterDto.PurchasePrice.HasValue)
                    printer.PurchasePrice = updatePrinterDto.PurchasePrice.Value;
                if (updatePrinterDto.TotalPagesPrinted.HasValue)
                    printer.TotalPagesPrinted = updatePrinterDto.TotalPagesPrinted.Value;
                if (updatePrinterDto.LastMaintenanceDate.HasValue)
                    printer.LastMaintenanceDate = DateTime.SpecifyKind(updatePrinterDto.LastMaintenanceDate.Value, DateTimeKind.Utc);
                if (!string.IsNullOrEmpty(updatePrinterDto.Notes))
                    printer.Notes = updatePrinterDto.Notes;

                _repository.Update(printer);
                await _repository.SaveChangesAsync();
                
                var printerDto = MapToDto(printer);
                return Result<PrinterDto>.SuccessResult(printerDto);
            }
            catch (Exception ex)
            {
                return Result<PrinterDto>.FailureResult($"Yazıcı güncellenirken hata oluştu: {ex.Message}");
            }
        }

        public async Task<Result<bool>> DeleteAsync(int id)
        {
            try
            {
                var printer = await _repository.GetByIdAsync(id);
                if (printer == null)
                    return Result<bool>.FailureResult("Yazıcı bulunamadı");

                _repository.Delete(printer);
                await _repository.SaveChangesAsync();
                return Result<bool>.SuccessResult(true);
            }
            catch (Exception ex)
            {
                return Result<bool>.FailureResult($"Yazıcı silinirken hata oluştu: {ex.Message}");
            }
        }

        public async Task<Result<PrinterStatisticsDto>> GetStatisticsAsync()
        {
            try
            {
                var printers = await _repository.GetAllAsync();
                
                var statistics = new PrinterStatisticsDto
                {
                    TotalPrinters = printers.Count(),
                    ActivePrinters = printers.Count(p => p.Status == PrinterStatus.Active),
                    UnderMaintenancePrinters = printers.Count(p => p.Status == PrinterStatus.UnderMaintenance),
                    RetiredPrinters = printers.Count(p => p.Status == PrinterStatus.Retired),
                    TotalPurchaseCost = printers.Sum(p => p.PurchasePrice),
                    TotalPagesPrinted = printers.Sum(p => p.TotalPagesPrinted)
                };

                // Model istatistikleri
                var modelStats = printers
                    .Where(p => p.PrinterModel != null)
                    .GroupBy(p => new { p.PrinterModel.Model, p.PrinterModel.Brand })
                    .Select(g => new PrinterModelStatisticsDto
                    {
                        Model = g.Key.Model,
                        Brand = g.Key.Brand,
                        Count = g.Count(),
                        TotalCost = g.Sum(p => p.PurchasePrice),
                        TotalPages = g.Sum(p => p.TotalPagesPrinted),
                        CostPerPage = g.Sum(p => p.TotalPagesPrinted) > 0 
                            ? g.Sum(p => p.PurchasePrice) / g.Sum(p => p.TotalPagesPrinted) 
                            : 0
                    })
                    .ToList();

                // Departman istatistikleri
                var departmentStats = printers
                    .GroupBy(p => p.DepartmentOrRoom)
                    .Select(g => new DepartmentStatisticsDto
                    {
                        Department = g.Key,
                        PrinterCount = g.Count(),
                        TotalCost = g.Sum(p => p.PurchasePrice),
                        TotalPages = g.Sum(p => p.TotalPagesPrinted),
                        CostPerPage = g.Sum(p => p.TotalPagesPrinted) > 0 
                            ? g.Sum(p => p.PurchasePrice) / g.Sum(p => p.TotalPagesPrinted) 
                            : 0
                    })
                    .ToList();

                statistics.ModelStatistics = modelStats;
                statistics.DepartmentStatistics = departmentStats;

                return Result<PrinterStatisticsDto>.SuccessResult(statistics);
            }
            catch (Exception ex)
            {
                return Result<PrinterStatisticsDto>.FailureResult($"İstatistikler getirilirken hata oluştu: {ex.Message}");
            }
        }

        private PrinterDto MapToDto(PrinterEntity printer)
        {
            return new PrinterDto
            {
                Id = printer.Id,
                SerialNumber = printer.SerialNumber,
                DepartmentOrRoom = printer.DepartmentOrRoom,
                Quantity = printer.Quantity,
                Status = printer.Status.ToString(),
                PurchaseDate = printer.PurchaseDate,
                PurchasePrice = printer.PurchasePrice,
                TotalPagesPrinted = printer.TotalPagesPrinted,
                LastMaintenanceDate = printer.LastMaintenanceDate,
                Notes = printer.Notes,
                PrinterModelId = printer.PrinterModelId,
                SupplierId = printer.SupplierId,

                DepartmentId = printer.DepartmentId,
                PrinterModelBrand = printer.PrinterModel?.Brand,
                PrinterModelModel = printer.PrinterModel?.Model,
                PrinterModelAverageLifetimePages = printer.PrinterModel?.AverageLifetimePages,
                PrinterModelAverageTonerCost = printer.PrinterModel?.AverageTonerCost,
                PrinterModelAverageSparePartCost = printer.PrinterModel?.AverageSparePartCost,
                PrinterModelAverageFailureRate = printer.PrinterModel?.AverageFailureRate,
                PrinterModelAverageMaintenanceCost = printer.PrinterModel?.AverageMaintenanceCost,
                PrinterModelAveragePagesPerMonth = printer.PrinterModel?.AveragePagesPerMonth,
                PrinterModelIsColor = printer.PrinterModel?.IsColor,
                PrinterModelIsNetwork = printer.PrinterModel?.IsNetwork,
                PrinterModelIsWireless = printer.PrinterModel?.IsWireless,
                PrinterModelTechnicalSpecs = printer.PrinterModel?.TechnicalSpecs,
                TotalTonerCost = 0, // TODO: Calculate from related entities
                TotalMaintenanceCost = 0, // TODO: Calculate from related entities
                CostPerPage = printer.TotalPagesPrinted > 0 ? printer.PurchasePrice / printer.TotalPagesPrinted : 0,
                TotalTonerUsages = 0, // TODO: Calculate from related entities
                TotalMaintenances = 0 // TODO: Calculate from related entities
            };
        }
    }
} 