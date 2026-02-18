using Api.Core;
using Api.Features.TonerUsage.Entities;
using Api.Features.TonerUsage.Dtos;
using Api.Features.TonerUsage.Repositories;
using Microsoft.EntityFrameworkCore;

namespace Api.Features.TonerUsage.Services
{
    public class TonerUsageService : ITonerUsageService
    {
        private readonly TonerUsageRepository _repository;

        public TonerUsageService(TonerUsageRepository repository)
        {
            _repository = repository;
        }

        public async Task<ServiceResult<IEnumerable<TonerUsageDto>>> GetAllAsync()
        {
            try
            {
                var entities = await _repository.GetAllAsync();
                var dtos = entities.Select(e => new TonerUsageDto
                {
                    Id = e.Id,
                    TonerModel = e.TonerModel,
                    TonerBrand = e.TonerBrand,
                    PagesPrinted = e.PagesPrinted,
                    ExpectedPages = e.ExpectedPages,
                    TonerCost = e.TonerCost,
                    Status = e.Status.ToString(),
                    InstallationDate = e.InstallationDate,
                    ReplacementDate = e.ReplacementDate,
                    CreatedAt = e.CreatedAt,
                    UpdatedAt = e.UpdatedAt ?? DateTime.UtcNow
                });

                return new ServiceResult<IEnumerable<TonerUsageDto>>
                {
                    success = true,
                    data = dtos,
                    message = "Toner kullanımları başarıyla getirildi"
                };
            }
            catch (Exception ex)
            {
                return new ServiceResult<IEnumerable<TonerUsageDto>>
                {
                    success = false,
                    message = $"Toner kullanımları getirilirken hata oluştu: {ex.Message}"
                };
            }
        }

        public async Task<ServiceResult<TonerUsageDto>> GetByIdAsync(int id)
        {
            try
            {
                var entity = await _repository.GetByIdAsync(id);
                if (entity == null)
                {
                    return new ServiceResult<TonerUsageDto>
                    {
                        success = false,
                        message = "Toner kullanımı bulunamadı"
                    };
                }

                var dto = new TonerUsageDto
                {
                    Id = entity.Id,
                    TonerModel = entity.TonerModel,
                    TonerBrand = entity.TonerBrand,
                    PagesPrinted = entity.PagesPrinted,
                    ExpectedPages = entity.ExpectedPages,
                    TonerCost = entity.TonerCost,
                    Status = entity.Status.ToString(),
                    InstallationDate = entity.InstallationDate,
                    ReplacementDate = entity.ReplacementDate,
                    CreatedAt = entity.CreatedAt,
                    UpdatedAt = entity.UpdatedAt ?? DateTime.UtcNow
                };

                return new ServiceResult<TonerUsageDto>
                {
                    success = true,
                    data = dto,
                    message = "Toner kullanımı başarıyla getirildi"
                };
            }
            catch (Exception ex)
            {
                return new ServiceResult<TonerUsageDto>
                {
                    success = false,
                    message = $"Toner kullanımı getirilirken hata oluştu: {ex.Message}"
                };
            }
        }

        public async Task<ServiceResult<TonerUsageDto>> CreateAsync(CreateTonerUsageDto createTonerUsageDto)
        {
            try
            {
                var entity = new TonerUsageEntity
                {
                    PrinterId = createTonerUsageDto.PrinterId,
                    TonerModel = createTonerUsageDto.TonerModel,
                    TonerBrand = createTonerUsageDto.TonerBrand,
                    PagesPrinted = createTonerUsageDto.PagesPrinted,
                    ExpectedPages = createTonerUsageDto.ExpectedPages,
                    TonerCost = createTonerUsageDto.TonerCost,
                    Status = Enum.Parse<TonerStatus>(createTonerUsageDto.Status),
                    InstallationDate = createTonerUsageDto.UsageDate,
                    CreatedAt = DateTime.UtcNow,
                    UpdatedAt = DateTime.UtcNow
                };

                var createdEntity = await _repository.AddAsync(entity);
                await _repository.SaveChangesAsync();

                var dto = new TonerUsageDto
                {
                    Id = createdEntity.Id,
                    TonerModel = createdEntity.TonerModel,
                    TonerBrand = createdEntity.TonerBrand,
                    PagesPrinted = createdEntity.PagesPrinted,
                    ExpectedPages = createdEntity.ExpectedPages,
                    TonerCost = createdEntity.TonerCost,
                    Status = createdEntity.Status.ToString(),
                    InstallationDate = createdEntity.InstallationDate,
                    ReplacementDate = createdEntity.ReplacementDate,
                    CreatedAt = createdEntity.CreatedAt,
                    UpdatedAt = createdEntity.UpdatedAt ?? DateTime.UtcNow
                };

                return new ServiceResult<TonerUsageDto>
                {
                    success = true,
                    data = dto,
                    message = "Toner kullanımı başarıyla oluşturuldu"
                };
            }
            catch (Exception ex)
            {
                return new ServiceResult<TonerUsageDto>
                {
                    success = false,
                    message = $"Toner kullanımı oluşturulurken hata oluştu: {ex.Message}"
                };
            }
        }

        public async Task<ServiceResult<TonerUsageDto>> UpdateAsync(int id, UpdateTonerUsageDto updateTonerUsageDto)
        {
            try
            {
                var entity = await _repository.GetByIdAsync(id);
                if (entity == null)
                {
                    return new ServiceResult<TonerUsageDto>
                    {
                        success = false,
                        message = "Toner kullanımı bulunamadı"
                    };
                }

                if (updateTonerUsageDto.TonerModel != null)
                    entity.TonerModel = updateTonerUsageDto.TonerModel;
                if (updateTonerUsageDto.TonerBrand != null)
                    entity.TonerBrand = updateTonerUsageDto.TonerBrand;
                if (updateTonerUsageDto.PagesPrinted.HasValue)
                    entity.PagesPrinted = updateTonerUsageDto.PagesPrinted.Value;
                if (updateTonerUsageDto.ExpectedPages.HasValue)
                    entity.ExpectedPages = updateTonerUsageDto.ExpectedPages.Value;
                if (updateTonerUsageDto.TonerCost.HasValue)
                    entity.TonerCost = updateTonerUsageDto.TonerCost.Value;
                if (updateTonerUsageDto.Status != null)
                    entity.Status = Enum.Parse<TonerStatus>(updateTonerUsageDto.Status);
                if (updateTonerUsageDto.UsageDate.HasValue)
                    entity.InstallationDate = updateTonerUsageDto.UsageDate.Value;
                entity.UpdatedAt = DateTime.UtcNow;

                await _repository.UpdateAsync(entity);
                await _repository.SaveChangesAsync();

                var dto = new TonerUsageDto
                {
                    Id = entity.Id,
                    TonerModel = entity.TonerModel,
                    TonerBrand = entity.TonerBrand,
                    PagesPrinted = entity.PagesPrinted,
                    ExpectedPages = entity.ExpectedPages,
                    TonerCost = entity.TonerCost,
                    Status = entity.Status.ToString(),
                    InstallationDate = entity.InstallationDate,
                    ReplacementDate = entity.ReplacementDate,
                    CreatedAt = entity.CreatedAt,
                    UpdatedAt = entity.UpdatedAt ?? DateTime.UtcNow
                };

                return new ServiceResult<TonerUsageDto>
                {
                    success = true,
                    data = dto,
                    message = "Toner kullanımı başarıyla güncellendi"
                };
            }
            catch (Exception ex)
            {
                return new ServiceResult<TonerUsageDto>
                {
                    success = false,
                    message = $"Toner kullanımı güncellenirken hata oluştu: {ex.Message}"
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
                        message = "Toner kullanımı bulunamadı"
                    };
                }

                await _repository.DeleteAsync(entity.Id);
                await _repository.SaveChangesAsync();

                return new ServiceResult<bool>
                {
                    success = true,
                    data = true,
                    message = "Toner kullanımı başarıyla silindi"
                };
            }
            catch (Exception ex)
            {
                return new ServiceResult<bool>
                {
                    success = false,
                    message = $"Toner kullanımı silinirken hata oluştu: {ex.Message}"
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
                    TotalTonerUsages = entities.Count(),
                    TotalPagesPrinted = entities.Sum(e => e.PagesPrinted),
                    TotalCost = entities.Sum(e => e.TonerCost),
                    AverageEfficiency = entities.Any() ? entities.Average(e => (double)e.PagesPrinted / e.ExpectedPages * 100) : 0,
                    StatusDistribution = entities.GroupBy(e => e.Status)
                        .Select(g => new { Status = g.Key, Count = g.Count() })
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