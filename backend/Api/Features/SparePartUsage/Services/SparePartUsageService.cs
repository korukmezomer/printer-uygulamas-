using Api.Core;
using Api.Features.SparePartUsage.Entities;
using Api.Features.SparePartUsage.Dtos;
using Api.Features.SparePartUsage.Repositories;
using Microsoft.EntityFrameworkCore;

namespace Api.Features.SparePartUsage.Services
{
    public class SparePartUsageService : Service<SparePartUsageEntity, SparePartUsageDto>, IService<SparePartUsageDto>
    {
        public SparePartUsageService(SparePartUsageRepository repository) : base(repository)
        {
        }

        public override async Task<SparePartUsageDto> GetByIdAsync(int id)
        {
            var entity = await _repository.GetByIdAsync(id);
            if (entity == null)
                throw new InvalidOperationException($"SparePartUsage with id {id} not found");
            return MapToDto(entity);
        }

        public override async Task<IEnumerable<SparePartUsageDto>> GetAllAsync()
        {
            var entities = await _repository.GetAllAsync();
            return entities.Select(MapToDto);
        }

        public override async Task<SparePartUsageDto> AddAsync(SparePartUsageDto dto)
        {
            var entity = MapToEntity(dto);
            var result = await _repository.AddAsync(entity);
            return MapToDto(result);
        }

        public override async Task<SparePartUsageDto> UpdateAsync(int id, SparePartUsageDto dto)
        {
            var entity = MapToEntity(dto);
            entity.Id = id;
            var result = await _repository.UpdateAsync(entity);
            if (result == null)
                throw new InvalidOperationException($"SparePartUsage with id {id} not found");
            return MapToDto(result);
        }

        public override async Task DeleteAsync(int id)
        {
            await _repository.DeleteAsync(id);
        }
        
        public async Task<SparePartUsageDto> CreateAsync(SparePartUsageDto dto)
        {
            return await AddAsync(dto);
        }
        
        private SparePartUsageDto MapToDto(SparePartUsageEntity entity)
        {
            var daysInstalled = (DateTime.UtcNow - entity.InstallDate).Days;

            var costPerPage = entity.PagesPrinted.HasValue && entity.PagesPrinted.Value > 0 
                ? (decimal)(entity.Cost / entity.PagesPrinted.Value) 
                : 0;

            var efficiencyPercentage = entity.PagesPrinted.HasValue && entity.PagesPrinted.Value > 0 
                ? Math.Min(100, (entity.PagesPrinted.Value / 1000.0) * 100) // Assuming 1000 pages is 100% efficiency
                : 0;

            return new SparePartUsageDto
            {
                Id = entity.Id,
                SparePartId = entity.SparePartId,
                PrinterId = entity.PrinterId,
                InstallDate = entity.InstallDate,
                RemovalDate = entity.RemovalDate,
                Cost = entity.Cost,
                Technician = entity.Technician,
                Company = entity.Company,
                Status = entity.Status.ToString(),
                Reason = entity.Reason,
                Notes = entity.Notes,
                PagesPrinted = entity.PagesPrinted,
                CreatedAt = entity.CreatedAt,
                UpdatedAt = entity.UpdatedAt ?? DateTime.UtcNow,
                
                // Calculated fields
                SparePartName = entity.SparePart?.Name ?? "Bilinmiyor",
                PrinterModel = entity.Printer?.PrinterModel != null 
                    ? $"{entity.Printer.PrinterModel.Brand} {entity.Printer.PrinterModel.Model}" 
                    : "Bilinmiyor",
                PrinterLocation = entity.Printer?.DepartmentOrRoom ?? "Bilinmiyor",
                DaysInstalled = daysInstalled,
                CostPerPage = costPerPage,
                EfficiencyPercentage = (decimal)efficiencyPercentage
            };
        }
        
        private SparePartUsageEntity MapToEntity(SparePartUsageDto dto)
        {
            SparePartUsageStatus status;
            try
            {
                status = !string.IsNullOrEmpty(dto.Status) ? Enum.Parse<SparePartUsageStatus>(dto.Status) : SparePartUsageStatus.Installed;
            }
            catch (ArgumentException)
            {
                // If the status is invalid, default to Installed
                status = SparePartUsageStatus.Installed;
            }

            return new SparePartUsageEntity
            {
                Id = dto.Id,
                SparePartId = dto.SparePartId,
                PrinterId = dto.PrinterId,
                InstallDate = dto.InstallDate,
                RemovalDate = dto.RemovalDate,
                Cost = dto.Cost,
                Technician = dto.Technician,
                Company = dto.Company,
                Status = status,
                Reason = dto.Reason,
                Notes = dto.Notes,
                PagesPrinted = dto.PagesPrinted,
                CreatedAt = dto.CreatedAt,
                UpdatedAt = dto.UpdatedAt
            };
        }
    }
} 