using Api.Core;
using Api.Features.SparePart.Entities;
using Api.Features.SparePart.Dtos;
using Api.Features.SparePart.Repositories;
using Microsoft.EntityFrameworkCore;

namespace Api.Features.SparePart.Services
{
    public class SparePartService : ISparePartService
    {
        private readonly SparePartRepository _repository;

        public SparePartService(SparePartRepository repository)
        {
            _repository = repository;
        }

        public async Task<ServiceResult<IEnumerable<SparePartDto>>> GetAllAsync()
        {
            try
            {
                var entities = await _repository.GetAllAsync();
                var dtos = entities.Select(e => new SparePartDto
                {
                    Id = e.Id,
                    Name = e.Name,
                    Brand = e.Brand,
                    Model = e.Model,
                    PartNumber = e.PartNumber,
                    ForPrinterModelId = e.ForPrinterModelId,
                    UnitCost = e.UnitCost,
                    SupplierId = e.SupplierId,
                    Type = e.Type.ToString(),
                    ExpectedLifetime = e.ExpectedLifetime,
                    MinStockLevel = e.MinStockLevel,
                    CurrentStock = e.CurrentStock,
                    IsActive = e.IsActive,
                    Description = e.Description,
                    Notes = e.Notes,
                    CreatedAt = e.CreatedAt,
                    UpdatedAt = e.UpdatedAt ?? DateTime.UtcNow,
                    ForPrinterModelName = e.ForPrinterModel != null ? $"{e.ForPrinterModel.Brand} {e.ForPrinterModel.Model}" : "Bilinmeyen Model",
                    SupplierName = e.Supplier?.Name ?? "Bilinmeyen Tedarikçi",
                    UsageCount = e.Usages?.Count ?? 0,
                    TotalSpent = e.Usages?.Sum(u => u.Cost) ?? 0,
                    IsLowStock = e.CurrentStock <= e.MinStockLevel,
                    DaysUntilStockout = e.CurrentStock > 0 ? (e.CurrentStock * 30) / Math.Max(1, e.Usages?.Count ?? 1) : 0
                });

                return new ServiceResult<IEnumerable<SparePartDto>>
                {
                    success = true,
                    data = dtos,
                    message = "Yedek parçalar başarıyla getirildi"
                };
            }
            catch (Exception ex)
            {
                return new ServiceResult<IEnumerable<SparePartDto>>
                {
                    success = false,
                    message = $"Yedek parçalar getirilirken hata oluştu: {ex.Message}"
                };
            }
        }

        public async Task<ServiceResult<SparePartDto>> GetByIdAsync(int id)
        {
            try
            {
                var entity = await _repository.GetByIdAsync(id);
                if (entity == null)
                {
                    return new ServiceResult<SparePartDto>
                    {
                        success = false,
                        message = "Yedek parça bulunamadı"
                    };
                }

                var dto = new SparePartDto
                {
                    Id = entity.Id,
                    Name = entity.Name,
                    Brand = entity.Brand,
                    Model = entity.Model,
                    PartNumber = entity.PartNumber,
                    ForPrinterModelId = entity.ForPrinterModelId,
                    UnitCost = entity.UnitCost,
                    SupplierId = entity.SupplierId,
                    Type = entity.Type.ToString(),
                    ExpectedLifetime = entity.ExpectedLifetime,
                    MinStockLevel = entity.MinStockLevel,
                    CurrentStock = entity.CurrentStock,
                    IsActive = entity.IsActive,
                    Description = entity.Description,
                    Notes = entity.Notes,
                    CreatedAt = entity.CreatedAt,
                    UpdatedAt = entity.UpdatedAt ?? DateTime.UtcNow,
                    ForPrinterModelName = entity.ForPrinterModel != null ? $"{entity.ForPrinterModel.Brand} {entity.ForPrinterModel.Model}" : "Bilinmeyen Model",
                    SupplierName = entity.Supplier?.Name ?? "Bilinmeyen Tedarikçi",
                    UsageCount = entity.Usages?.Count ?? 0,
                    TotalSpent = entity.Usages?.Sum(u => u.Cost) ?? 0,
                    IsLowStock = entity.CurrentStock <= entity.MinStockLevel,
                    DaysUntilStockout = entity.CurrentStock > 0 ? (entity.CurrentStock * 30) / Math.Max(1, entity.Usages?.Count ?? 1) : 0
                };

                return new ServiceResult<SparePartDto>
                {
                    success = true,
                    data = dto,
                    message = "Yedek parça başarıyla getirildi"
                };
            }
            catch (Exception ex)
            {
                return new ServiceResult<SparePartDto>
                {
                    success = false,
                    message = $"Yedek parça getirilirken hata oluştu: {ex.Message}"
                };
            }
        }

        public async Task<ServiceResult<SparePartDto>> CreateAsync(CreateSparePartDto createSparePartDto)
        {
            try
            {
                var entity = new SparePartEntity
                {
                    Name = createSparePartDto.Name,
                    Brand = createSparePartDto.Brand,
                    Model = createSparePartDto.Model,
                    PartNumber = createSparePartDto.PartNumber,
                    ForPrinterModelId = createSparePartDto.ForPrinterModelId,
                    UnitCost = createSparePartDto.UnitCost,
                    SupplierId = createSparePartDto.SupplierId,
                    Type = Enum.Parse<SparePartType>(createSparePartDto.Type),
                    ExpectedLifetime = createSparePartDto.ExpectedLifetime,
                    MinStockLevel = createSparePartDto.MinStockLevel,
                    CurrentStock = createSparePartDto.CurrentStock,
                    Description = createSparePartDto.Description,
                    Notes = createSparePartDto.Notes,
                    CreatedAt = DateTime.UtcNow,
                    UpdatedAt = DateTime.UtcNow
                };

                var createdEntity = await _repository.AddAsync(entity);
                await _repository.SaveChangesAsync();

                var dto = new SparePartDto
                {
                    Id = createdEntity.Id,
                    Name = createdEntity.Name,
                    Brand = createdEntity.Brand,
                    Model = createdEntity.Model,
                    PartNumber = createdEntity.PartNumber,
                    ForPrinterModelId = createdEntity.ForPrinterModelId,
                    UnitCost = createdEntity.UnitCost,
                    SupplierId = createdEntity.SupplierId,
                    Type = createdEntity.Type.ToString(),
                    ExpectedLifetime = createdEntity.ExpectedLifetime,
                    MinStockLevel = createdEntity.MinStockLevel,
                    CurrentStock = createdEntity.CurrentStock,
                    IsActive = createdEntity.IsActive,
                    Description = createdEntity.Description,
                    Notes = createdEntity.Notes,
                    CreatedAt = createdEntity.CreatedAt,
                    UpdatedAt = createdEntity.UpdatedAt ?? DateTime.UtcNow
                };

                return new ServiceResult<SparePartDto>
                {
                    success = true,
                    data = dto,
                    message = "Yedek parça başarıyla oluşturuldu"
                };
            }
            catch (Exception ex)
            {
                return new ServiceResult<SparePartDto>
                {
                    success = false,
                    message = $"Yedek parça oluşturulurken hata oluştu: {ex.Message}"
                };
            }
        }

        public async Task<ServiceResult<SparePartDto>> UpdateAsync(int id, UpdateSparePartDto updateSparePartDto)
        {
            try
            {
                var entity = await _repository.GetByIdAsync(id);
                if (entity == null)
                {
                    return new ServiceResult<SparePartDto>
                    {
                        success = false,
                        message = "Yedek parça bulunamadı"
                    };
                }

                if (updateSparePartDto.Name != null)
                    entity.Name = updateSparePartDto.Name;
                if (updateSparePartDto.Brand != null)
                    entity.Brand = updateSparePartDto.Brand;
                if (updateSparePartDto.Model != null)
                    entity.Model = updateSparePartDto.Model;
                if (updateSparePartDto.PartNumber != null)
                    entity.PartNumber = updateSparePartDto.PartNumber;
                if (updateSparePartDto.ForPrinterModelId.HasValue)
                    entity.ForPrinterModelId = updateSparePartDto.ForPrinterModelId.Value;
                if (updateSparePartDto.UnitCost.HasValue)
                    entity.UnitCost = updateSparePartDto.UnitCost.Value;
                if (updateSparePartDto.SupplierId.HasValue)
                    entity.SupplierId = updateSparePartDto.SupplierId.Value;
                if (updateSparePartDto.Type != null)
                    entity.Type = Enum.Parse<SparePartType>(updateSparePartDto.Type);
                if (updateSparePartDto.ExpectedLifetime.HasValue)
                    entity.ExpectedLifetime = updateSparePartDto.ExpectedLifetime.Value;
                if (updateSparePartDto.MinStockLevel.HasValue)
                    entity.MinStockLevel = updateSparePartDto.MinStockLevel.Value;
                if (updateSparePartDto.CurrentStock.HasValue)
                    entity.CurrentStock = updateSparePartDto.CurrentStock.Value;
                if (updateSparePartDto.IsActive.HasValue)
                    entity.IsActive = updateSparePartDto.IsActive.Value;
                if (updateSparePartDto.Description != null)
                    entity.Description = updateSparePartDto.Description;
                if (updateSparePartDto.Notes != null)
                    entity.Notes = updateSparePartDto.Notes;

                entity.UpdatedAt = DateTime.UtcNow;

                await _repository.UpdateAsync(entity);
                await _repository.SaveChangesAsync();

                var dto = new SparePartDto
                {
                    Id = entity.Id,
                    Name = entity.Name,
                    Brand = entity.Brand,
                    Model = entity.Model,
                    PartNumber = entity.PartNumber,
                    ForPrinterModelId = entity.ForPrinterModelId,
                    UnitCost = entity.UnitCost,
                    SupplierId = entity.SupplierId,
                    Type = entity.Type.ToString(),
                    ExpectedLifetime = entity.ExpectedLifetime,
                    MinStockLevel = entity.MinStockLevel,
                    CurrentStock = entity.CurrentStock,
                    IsActive = entity.IsActive,
                    Description = entity.Description,
                    Notes = entity.Notes,
                    CreatedAt = entity.CreatedAt,
                    UpdatedAt = entity.UpdatedAt ?? DateTime.UtcNow
                };

                return new ServiceResult<SparePartDto>
                {
                    success = true,
                    data = dto,
                    message = "Yedek parça başarıyla güncellendi"
                };
            }
            catch (Exception ex)
            {
                return new ServiceResult<SparePartDto>
                {
                    success = false,
                    message = $"Yedek parça güncellenirken hata oluştu: {ex.Message}"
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
                        message = "Yedek parça bulunamadı"
                    };
                }

                await _repository.DeleteAsync(entity.Id);
                await _repository.SaveChangesAsync();

                return new ServiceResult<bool>
                {
                    success = true,
                    data = true,
                    message = "Yedek parça başarıyla silindi"
                };
            }
            catch (Exception ex)
            {
                return new ServiceResult<bool>
                {
                    success = false,
                    message = $"Yedek parça silinirken hata oluştu: {ex.Message}"
                };
            }
        }

        public async Task<ServiceResult<object>> GetStatisticsAsync()
        {
            try
            {
                var entities = await _repository.GetAllAsync();
                
                var statistics = new
                {
                    TotalSpareParts = entities.Count(),
                    ActiveSpareParts = entities.Count(e => e.IsActive),
                    LowStockItems = entities.Count(e => e.CurrentStock <= e.MinStockLevel && e.CurrentStock > 0),
                    OutOfStockItems = entities.Count(e => e.CurrentStock == 0),
                    TotalInventoryValue = entities.Sum(e => e.UnitCost * e.CurrentStock),
                    TypeStatistics = entities.GroupBy(e => e.Type)
                        .Select(g => new { Type = g.Key.ToString(), Count = g.Count(), TotalValue = g.Sum(e => e.UnitCost * e.CurrentStock) })
                        .ToList()
                };

                return new ServiceResult<object>
                {
                    success = true,
                    data = statistics,
                    message = "İstatistikler başarıyla getirildi"
                };
            }
            catch (Exception ex)
            {
                return new ServiceResult<object>
                {
                    success = false,
                    message = $"İstatistikler getirilirken hata oluştu: {ex.Message}"
                };
            }
        }
    }
} 