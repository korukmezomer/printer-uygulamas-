using Api.Core;
using Api.Features.Assignment.Entities;
using Api.Features.Assignment.Dtos;
using Api.Features.Assignment.Repositories;
using Microsoft.EntityFrameworkCore;

namespace Api.Features.Assignment.Services
{
    public interface IAssignmentService
    {
        Task<Result<AssignmentDto>> GetByIdAsync(int id);
        Task<Result<IEnumerable<AssignmentDto>>> GetAllAsync();
        Task<Result<AssignmentDto>> CreateAsync(CreateAssignmentDto dto);
        Task<Result<AssignmentDto>> UpdateAsync(int id, UpdateAssignmentDto dto);
        Task<Result<bool>> DeleteAsync(int id);
        Task<Result<AssignmentStatisticsDto>> GetStatisticsAsync();
    }

    public class AssignmentService : IAssignmentService
    {
        private readonly AssignmentRepository _repository;
        private readonly KozmetikAppDbContext _context;

        public AssignmentService(AssignmentRepository repository, KozmetikAppDbContext context)
        {
            _repository = repository;
            _context = context;
        }

        public async Task<Result<AssignmentDto>> GetByIdAsync(int id)
        {
            try
            {
                var assignment = await _context.Assignments
                    .Include(a => a.Printer)
                        .ThenInclude(p => p.PrinterModel)
                    .Include(a => a.User)
                    .Include(a => a.Department)
                    .FirstOrDefaultAsync(a => a.Id == id);

                if (assignment == null)
                    return Result<AssignmentDto>.FailureResult("Atama bulunamadı");

                var dto = new AssignmentDto
                {
                    Id = assignment.Id,
                    PrinterId = assignment.PrinterId,
                    UserId = assignment.UserId,
                    DepartmentId = assignment.DepartmentId,
                    StartDate = assignment.StartDate,
                    EndDate = assignment.EndDate,
                    Type = assignment.Type.ToString(),
                    Status = assignment.Status.ToString(),
                    AssignedBy = assignment.AssignedBy,
                    Reason = assignment.Reason,
                    Notes = assignment.Notes,
                    CreatedAt = assignment.CreatedAt,
                    UpdatedAt = assignment.UpdatedAt,
                    PrinterModel = assignment.Printer?.PrinterModel?.Model,
                    UserName = assignment.User != null ? $"{assignment.User.FirstName} {assignment.User.LastName}" : null,
                    DepartmentName = assignment.Department?.Name,
                    AssignmentDurationDays = assignment.EndDate.HasValue 
                        ? (assignment.EndDate.Value - assignment.StartDate).Days 
                        : (DateTime.UtcNow - assignment.StartDate).Days,
                    IsActive = assignment.Status == AssignmentStatus.Active,
                    
                    // Yazıcı bilgileri
                    SerialNumber = assignment.Printer?.SerialNumber,
                    PrinterModelBrand = assignment.Printer?.PrinterModel?.Brand,
                    PrinterModelModel = assignment.Printer?.PrinterModel?.Model,
                    TotalPagesPrinted = assignment.Printer?.TotalPagesPrinted,
                    PurchaseDate = assignment.Printer?.PurchaseDate,
                    PurchasePrice = assignment.Printer?.PurchasePrice,
                    PrinterModelIsColor = assignment.Printer?.PrinterModel?.IsColor,
                    PrinterModelIsNetwork = assignment.Printer?.PrinterModel?.IsNetwork,
                    PrinterModelIsWireless = assignment.Printer?.PrinterModel?.IsWireless,
                    PrinterModelDescription = assignment.Printer?.PrinterModel?.Description
                };

                return Result<AssignmentDto>.SuccessResult(dto);
            }
            catch (Exception ex)
            {
                return Result<AssignmentDto>.FailureResult($"Atama getirilirken hata oluştu: {ex.Message}");
            }
        }

        public async Task<Result<IEnumerable<AssignmentDto>>> GetAllAsync()
        {
            try
            {
                var assignments = await _context.Assignments
                    .Include(a => a.Printer)
                        .ThenInclude(p => p.PrinterModel)
                    .Include(a => a.User)
                    .Include(a => a.Department)
                    .ToListAsync();

                var dtos = assignments.Select(a => new AssignmentDto
                {
                    Id = a.Id,
                    PrinterId = a.PrinterId,
                    UserId = a.UserId,
                    DepartmentId = a.DepartmentId,
                    StartDate = a.StartDate,
                    EndDate = a.EndDate,
                    Type = a.Type.ToString(),
                    Status = a.Status.ToString(),
                    AssignedBy = a.AssignedBy,
                    Reason = a.Reason,
                    Notes = a.Notes,
                    CreatedAt = a.CreatedAt,
                    UpdatedAt = a.UpdatedAt,
                    PrinterModel = a.Printer?.PrinterModel?.Model,
                    UserName = a.User != null ? $"{a.User.FirstName} {a.User.LastName}" : null,
                    DepartmentName = a.Department?.Name,
                    AssignmentDurationDays = a.EndDate.HasValue 
                        ? (a.EndDate.Value - a.StartDate).Days 
                        : (DateTime.UtcNow - a.StartDate).Days,
                    IsActive = a.Status == AssignmentStatus.Active,
                    
                    // Yazıcı bilgileri
                    SerialNumber = a.Printer?.SerialNumber,
                    PrinterModelBrand = a.Printer?.PrinterModel?.Brand,
                    PrinterModelModel = a.Printer?.PrinterModel?.Model,
                    TotalPagesPrinted = a.Printer?.TotalPagesPrinted,
                    PurchaseDate = a.Printer?.PurchaseDate,
                    PurchasePrice = a.Printer?.PurchasePrice,
                    PrinterModelIsColor = a.Printer?.PrinterModel?.IsColor,
                    PrinterModelIsNetwork = a.Printer?.PrinterModel?.IsNetwork,
                    PrinterModelIsWireless = a.Printer?.PrinterModel?.IsWireless,
                    PrinterModelDescription = a.Printer?.PrinterModel?.Description
                });

                return Result<IEnumerable<AssignmentDto>>.SuccessResult(dtos);
            }
            catch (Exception ex)
            {
                return Result<IEnumerable<AssignmentDto>>.FailureResult($"Atamalar getirilirken hata oluştu: {ex.Message}");
            }
        }

        public async Task<Result<AssignmentDto>> CreateAsync(CreateAssignmentDto dto)
        {
            try
            {
                // Aynı yazıcının aktif ataması var mı kontrol et
                var existingActiveAssignment = await _context.Assignments
                    .FirstOrDefaultAsync(a => a.PrinterId == dto.PrinterId && a.Status == AssignmentStatus.Active);

                if (existingActiveAssignment != null)
                {
                    return Result<AssignmentDto>.FailureResult($"Bu yazıcı zaten aktif bir atamaya sahip. Yazıcı ID: {dto.PrinterId}");
                }

                var assignment = new AssignmentEntity
                {
                    PrinterId = dto.PrinterId,
                    UserId = dto.UserId,
                    DepartmentId = dto.DepartmentId,
                    StartDate = DateTime.SpecifyKind(dto.StartDate, DateTimeKind.Utc),
                    Type = Enum.Parse<AssignmentType>(dto.Type),
                    Status = AssignmentStatus.Active,
                    AssignedBy = dto.AssignedBy,
                    Reason = dto.Reason,
                    Notes = dto.Notes
                };

                _context.Assignments.Add(assignment);
                await _context.SaveChangesAsync();

                return await GetByIdAsync(assignment.Id);
            }
            catch (Exception ex)
            {
                return Result<AssignmentDto>.FailureResult($"Atama oluşturulurken hata oluştu: {ex.Message}");
            }
        }

        public async Task<Result<AssignmentDto>> UpdateAsync(int id, UpdateAssignmentDto dto)
        {
            try
            {
                var assignment = await _context.Assignments.FindAsync(id);
                if (assignment == null)
                    return Result<AssignmentDto>.FailureResult("Atama bulunamadı");

                // Eğer yazıcı değiştiriliyorsa, yeni yazıcının aktif ataması var mı kontrol et
                if (dto.PrinterId.HasValue && dto.PrinterId.Value != assignment.PrinterId)
                {
                    var existingActiveAssignment = await _context.Assignments
                        .FirstOrDefaultAsync(a => a.PrinterId == dto.PrinterId.Value && 
                                                a.Status == AssignmentStatus.Active && 
                                                a.Id != id);

                    if (existingActiveAssignment != null)
                    {
                        return Result<AssignmentDto>.FailureResult($"Bu yazıcı zaten aktif bir atamaya sahip. Yazıcı ID: {dto.PrinterId.Value}");
                    }
                }

                if (dto.PrinterId.HasValue) assignment.PrinterId = dto.PrinterId.Value;
                if (dto.UserId.HasValue) assignment.UserId = dto.UserId.Value;
                if (dto.DepartmentId.HasValue) assignment.DepartmentId = dto.DepartmentId.Value;

                if (dto.StartDate.HasValue) assignment.StartDate = DateTime.SpecifyKind(dto.StartDate.Value, DateTimeKind.Utc);
                if (dto.EndDate.HasValue) assignment.EndDate = DateTime.SpecifyKind(dto.EndDate.Value, DateTimeKind.Utc);
                if (!string.IsNullOrEmpty(dto.Type)) assignment.Type = Enum.Parse<AssignmentType>(dto.Type);
                if (!string.IsNullOrEmpty(dto.Status)) assignment.Status = Enum.Parse<AssignmentStatus>(dto.Status);
                if (!string.IsNullOrEmpty(dto.AssignedBy)) assignment.AssignedBy = dto.AssignedBy;
                if (!string.IsNullOrEmpty(dto.Reason)) assignment.Reason = dto.Reason;
                if (!string.IsNullOrEmpty(dto.Notes)) assignment.Notes = dto.Notes;

                assignment.SetUpdatedAt();
                await _context.SaveChangesAsync();

                return await GetByIdAsync(id);
            }
            catch (Exception ex)
            {
                return Result<AssignmentDto>.FailureResult($"Atama güncellenirken hata oluştu: {ex.Message}");
            }
        }

        public async Task<Result<bool>> DeleteAsync(int id)
        {
            try
            {
                var assignment = await _context.Assignments.FindAsync(id);
                if (assignment == null)
                    return Result<bool>.FailureResult("Atama bulunamadı");

                _context.Assignments.Remove(assignment);
                await _context.SaveChangesAsync();

                return Result<bool>.SuccessResult(true);
            }
            catch (Exception ex)
            {
                return Result<bool>.FailureResult($"Atama silinirken hata oluştu: {ex.Message}");
            }
        }

        public async Task<Result<AssignmentStatisticsDto>> GetStatisticsAsync()
        {
            try
            {
                var assignments = await _context.Assignments.ToListAsync();

                var statistics = new AssignmentStatisticsDto
                {
                    TotalAssignments = assignments.Count,
                    ActiveAssignments = assignments.Count(a => a.Status == AssignmentStatus.Active),
                    EndedAssignments = assignments.Count(a => a.Status == AssignmentStatus.Inactive),
                    UserAssignments = assignments.Count(a => a.Type == AssignmentType.User),
                    DepartmentAssignments = assignments.Count(a => a.Type == AssignmentType.Department),

                    TemporaryAssignments = assignments.Count(a => a.Type == AssignmentType.Temporary),
                    TypeStatistics = assignments.GroupBy(a => a.Type.ToString())
                        .Select(g => new AssignmentTypeStatisticsDto
                        {
                            Type = g.Key,
                            Count = g.Count(),
                            ActiveCount = g.Count(a => a.Status == AssignmentStatus.Active),
                            EndedCount = g.Count(a => a.Status == AssignmentStatus.Inactive)
                        }).ToList(),
                    StatusStatistics = assignments.GroupBy(a => a.Status.ToString())
                        .Select(g => new AssignmentStatusStatisticsDto
                        {
                            Status = g.Key,
                            Count = g.Count()
                        }).ToList()
                };

                return Result<AssignmentStatisticsDto>.SuccessResult(statistics);
            }
            catch (Exception ex)
            {
                return Result<AssignmentStatisticsDto>.FailureResult($"İstatistikler getirilirken hata oluştu: {ex.Message}");
            }
        }
    }
} 