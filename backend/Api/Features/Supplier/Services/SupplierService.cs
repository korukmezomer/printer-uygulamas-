using Api.Core;
using Api.Features.Supplier.Entities;
using Api.Features.Supplier.Dtos;
using Api.Features.Supplier.Repositories;
using Api.Features.TonerUsage.Dtos;
using Api.Features.SparePart.Dtos;
using Api.Features.Printer.Dtos;
using System.Collections.Generic;
using System.Threading.Tasks;
using System.Linq;
using System;

namespace Api.Features.Supplier.Services
{
    public class SupplierService : ISupplierService
    {
        private readonly ISupplierRepository _repository;

        public SupplierService(ISupplierRepository repository)
        {
            _repository = repository;
        }

        public async Task<ServiceResult<IEnumerable<SupplierDto>>> GetAllAsync()
        {
            try
            {
                var entities = await _repository.GetAllAsync();
                var dtos = entities.Select(MapToDto).ToList();
                
                return new ServiceResult<IEnumerable<SupplierDto>>
                {
                    success = true,
                    data = dtos,
                    message = "Suppliers retrieved successfully"
                };
            }
            catch (Exception ex)
            {
                return new ServiceResult<IEnumerable<SupplierDto>>
                {
                    success = false,
                    message = $"Error retrieving suppliers: {ex.Message}"
                };
            }
        }

        public async Task<ServiceResult<SupplierDto>> GetByIdAsync(int id)
        {
            try
            {
                var entity = await _repository.GetByIdAsync(id);
                if (entity == null)
                {
                    return new ServiceResult<SupplierDto>
                    {
                        success = false,
                        message = "Supplier not found"
                    };
                }

                var dto = MapToDto(entity);
                return new ServiceResult<SupplierDto>
                {
                    success = true,
                    data = dto,
                    message = "Supplier retrieved successfully"
                };
            }
            catch (Exception ex)
            {
                return new ServiceResult<SupplierDto>
                {
                    success = false,
                    message = $"Error retrieving supplier: {ex.Message}"
                };
            }
        }

        public async Task<ServiceResult<SupplierDto>> CreateAsync(CreateSupplierDto createDto)
        {
            try
            {
                var entity = new SupplierEntity
                {
                    Name = createDto.Name,
                    ContactPerson = createDto.ContactPerson,
                    Address = createDto.Address,
                    Email = createDto.Email,
                    Phone = createDto.Phone,
                    Website = createDto.Website,
                    Type = Enum.TryParse<SupplierType>(createDto.Type, out var type) ? type : SupplierType.All,
                    TaxNumber = createDto.TaxNumber,
                    Notes = createDto.Notes,
                    IsActive = true,
                    CreatedAt = DateTime.UtcNow,
                    UpdatedAt = DateTime.UtcNow
                };

                var createdEntity = await _repository.AddAsync(entity);
                var dto = MapToDto(createdEntity);

                return new ServiceResult<SupplierDto>
                {
                    success = true,
                    data = dto,
                    message = "Supplier created successfully"
                };
            }
            catch (Exception ex)
            {
                return new ServiceResult<SupplierDto>
                {
                    success = false,
                    message = $"Error creating supplier: {ex.Message}"
                };
            }
        }

        public async Task<ServiceResult<SupplierDto>> UpdateAsync(int id, UpdateSupplierDto updateDto)
        {
            try
            {
                var entity = await _repository.GetByIdAsync(id);
                if (entity == null)
                {
                    return new ServiceResult<SupplierDto>
                    {
                        success = false,
                        message = "Supplier not found"
                    };
                }

                if (updateDto.Name != null) entity.Name = updateDto.Name;
                if (updateDto.ContactPerson != null) entity.ContactPerson = updateDto.ContactPerson;
                if (updateDto.Address != null) entity.Address = updateDto.Address;
                if (updateDto.Email != null) entity.Email = updateDto.Email;
                if (updateDto.Phone != null) entity.Phone = updateDto.Phone;
                if (updateDto.Website != null) entity.Website = updateDto.Website;
                if (updateDto.Type != null && Enum.TryParse<SupplierType>(updateDto.Type, out var type))
                    entity.Type = type;
                if (updateDto.TaxNumber != null) entity.TaxNumber = updateDto.TaxNumber;
                if (updateDto.Notes != null) entity.Notes = updateDto.Notes;
                if (updateDto.IsActive.HasValue) entity.IsActive = updateDto.IsActive.Value;
                
                entity.UpdatedAt = DateTime.UtcNow;

                var updatedEntity = await _repository.UpdateAsync(entity);
                var dto = MapToDto(updatedEntity);

                return new ServiceResult<SupplierDto>
                {
                    success = true,
                    data = dto,
                    message = "Supplier updated successfully"
                };
            }
            catch (Exception ex)
            {
                return new ServiceResult<SupplierDto>
                {
                    success = false,
                    message = $"Error updating supplier: {ex.Message}"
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
                        message = "Supplier not found"
                    };
                }

                await _repository.DeleteAsync(id);
                return new ServiceResult<bool>
                {
                    success = true,
                    data = true,
                    message = "Supplier deleted successfully"
                };
            }
            catch (Exception ex)
            {
                return new ServiceResult<bool>
                {
                    success = false,
                    message = $"Error deleting supplier: {ex.Message}"
                };
            }
        }

        public async Task<ServiceResult<int>> GetActiveSupplierCountAsync()
        {
            try
            {
                var entities = await _repository.GetAllAsync();
                var count = entities.Count(e => e.IsActive);
                
                return new ServiceResult<int>
                {
                    success = true,
                    data = count,
                    message = "Active supplier count retrieved successfully"
                };
            }
            catch (Exception ex)
            {
                return new ServiceResult<int>
                {
                    success = false,
                    message = $"Error getting active supplier count: {ex.Message}"
                };
            }
        }

        public async Task<ServiceResult<IEnumerable<SupplierDto>>> GetByTypeAsync(SupplierType type)
        {
            try
            {
                var entities = await _repository.GetAllAsync();
                var filteredEntities = entities.Where(e => e.Type == type && e.IsActive);
                var dtos = filteredEntities.Select(MapToDto).ToList();
                
                return new ServiceResult<IEnumerable<SupplierDto>>
                {
                    success = true,
                    data = dtos,
                    message = $"Suppliers of type {type} retrieved successfully"
                };
            }
            catch (Exception ex)
            {
                return new ServiceResult<IEnumerable<SupplierDto>>
                {
                    success = false,
                    message = $"Error retrieving suppliers by type: {ex.Message}"
                };
            }
        }

        private SupplierDto MapToDto(SupplierEntity entity)
        {
            return new SupplierDto
            {
                Id = entity.Id,
                Name = entity.Name,
                ContactPerson = entity.ContactPerson,
                Address = entity.Address,
                Email = entity.Email,
                Phone = entity.Phone,
                Website = entity.Website,
                Type = entity.Type.ToString(),
                IsActive = entity.IsActive,
                TaxNumber = entity.TaxNumber,
                Notes = entity.Notes,
                CreatedAt = entity.CreatedAt,
                UpdatedAt = entity.UpdatedAt ?? entity.CreatedAt,
                Printers = entity.Printers.Select(p => new PrinterDto
                {
                    Id = p.Id,
                    SerialNumber = p.SerialNumber,
                    DepartmentOrRoom = p.DepartmentOrRoom,
                    Quantity = p.Quantity,
                    Status = p.Status.ToString(),
                    PurchaseDate = p.PurchaseDate,
                    PurchasePrice = p.PurchasePrice,
                    TotalPagesPrinted = p.TotalPagesPrinted,
                    LastMaintenanceDate = p.LastMaintenanceDate,
                    Notes = p.Notes,
                    PrinterModelId = p.PrinterModelId,
                    SupplierId = p.SupplierId,

                    DepartmentId = p.DepartmentId,
                    PrinterModelBrand = p.PrinterModel?.Brand,
                    PrinterModelModel = p.PrinterModel?.Model
                }).ToList(),
                SpareParts = entity.SpareParts.Select(sp => new SparePartDto
                {
                    Id = sp.Id,
                    Name = sp.Name,
                    Brand = sp.Brand,
                    Model = sp.Model,
                    PartNumber = sp.PartNumber,
                    ForPrinterModelId = sp.ForPrinterModelId,
                    UnitCost = sp.UnitCost,
                    SupplierId = sp.SupplierId,
                    Type = sp.Type.ToString(),
                    ExpectedLifetime = sp.ExpectedLifetime,
                    MinStockLevel = sp.MinStockLevel,
                    CurrentStock = sp.CurrentStock,
                    Description = sp.Description,
                    Notes = sp.Notes,
                    CreatedAt = sp.CreatedAt,
                    UpdatedAt = sp.UpdatedAt ?? sp.CreatedAt
                }).ToList(),
                TonerUsages = entity.TonerUsages.Select(t => new TonerUsageDto
                {
                    Id = t.Id,
                    PrinterId = t.PrinterId,
                    TonerModel = t.TonerModel,
                    TonerBrand = t.TonerBrand,
                    PagesPrinted = t.PagesPrinted,
                    InstallationDate = t.InstallationDate,
                    ReplacementDate = t.ReplacementDate ?? t.InstallationDate,
                    TonerCost = t.TonerCost,
                    ExpectedPages = t.ExpectedPages,
                    Status = t.Status.ToString(),
                    CreatedAt = t.CreatedAt,
                    UpdatedAt = t.UpdatedAt ?? t.CreatedAt
                }).ToList()
            };
        }

        private SupplierEntity MapToEntity(SupplierDto dto)
        {
            return new SupplierEntity
            {
                Id = dto.Id,
                Name = dto.Name,
                ContactPerson = dto.ContactPerson,
                Address = dto.Address,
                Email = dto.Email,
                Phone = dto.Phone,
                Website = dto.Website,
                Type = Enum.TryParse<SupplierType>(dto.Type, out var t) ? t : SupplierType.All,
                IsActive = dto.IsActive,
                TaxNumber = dto.TaxNumber,
                Notes = dto.Notes,
                CreatedAt = dto.CreatedAt,
                UpdatedAt = dto.UpdatedAt,
            };
        }
    }
} 