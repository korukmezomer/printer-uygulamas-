using Api.Core;
using Api.Features.Warranty.Entities;
using Api.Features.Warranty.Dtos;
using Api.Features.Warranty.Repositories;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace Api.Features.Warranty.Services
{
    public class WarrantyService
    {
        private readonly WarrantyRepository _repository;

        public WarrantyService(WarrantyRepository repository)
        {
            _repository = repository;
        }

        public async Task<IEnumerable<WarrantyDto>> GetAllAsync()
        {
            var entities = await _repository.GetAllAsync();
            return entities.Select(e => new WarrantyDto
            {
                Id = e.Id,
                PrinterId = e.PrinterId,
                StartDate = e.StartDate,
                EndDate = e.EndDate,
                WarrantyProvider = e.WarrantyProvider,
                CoverageDetails = e.CoverageDetails,
                Type = e.Type.ToString(),
                Status = e.Status.ToString(),
                ContractNumber = e.ContractNumber,
                ContractValue = e.ContractValue,
                ContactPerson = e.ContactPerson,
                ContactPhone = e.ContactPhone,
                ContactEmail = e.ContactEmail,
                Notes = e.Notes,
                CreatedAt = e.CreatedAt,
                UpdatedAt = e.UpdatedAt ?? DateTime.UtcNow,
                // Hesaplanmış alanlar
                PrinterModel = e.Printer?.PrinterModel != null ? 
                    $"{e.Printer.PrinterModel.Brand} {e.Printer.PrinterModel.Model}" : "Bilinmeyen Model",
                PrinterLocation = e.Printer?.DepartmentOrRoom ?? "Belirtilmemiş",
                DaysRemaining = (e.EndDate - DateTime.UtcNow).Days,
                IsExpired = e.EndDate <= DateTime.UtcNow,
                IsExpiringSoon = (e.EndDate - DateTime.UtcNow).Days <= 30 && e.EndDate > DateTime.UtcNow,
                WarrantyMaintenanceCount = e.WarrantyMaintenances?.Count ?? 0
            });
        }

        public async Task<WarrantyDto> GetByIdAsync(int id)
        {
            var entity = await _repository.GetByIdAsync(id);
            if (entity == null) return null;

            return new WarrantyDto
            {
                Id = entity.Id,
                PrinterId = entity.PrinterId,
                StartDate = entity.StartDate,
                EndDate = entity.EndDate,
                WarrantyProvider = entity.WarrantyProvider,
                CoverageDetails = entity.CoverageDetails,
                Type = entity.Type.ToString(),
                Status = entity.Status.ToString(),
                ContractNumber = entity.ContractNumber,
                ContractValue = entity.ContractValue,
                ContactPerson = entity.ContactPerson,
                ContactPhone = entity.ContactPhone,
                ContactEmail = entity.ContactEmail,
                Notes = entity.Notes,
                CreatedAt = entity.CreatedAt,
                UpdatedAt = entity.UpdatedAt ?? DateTime.UtcNow,
                // Hesaplanmış alanlar
                PrinterModel = entity.Printer?.PrinterModel != null ? 
                    $"{entity.Printer.PrinterModel.Brand} {entity.Printer.PrinterModel.Model}" : "Bilinmeyen Model",
                PrinterLocation = entity.Printer?.DepartmentOrRoom ?? "Belirtilmemiş",
                DaysRemaining = (entity.EndDate - DateTime.UtcNow).Days,
                IsExpired = entity.EndDate <= DateTime.UtcNow,
                IsExpiringSoon = (entity.EndDate - DateTime.UtcNow).Days <= 30 && entity.EndDate > DateTime.UtcNow,
                WarrantyMaintenanceCount = entity.WarrantyMaintenances?.Count ?? 0
            };
        }

        public async Task<WarrantyDto> CreateAsync(CreateWarrantyDto dto)
        {
            var entity = new WarrantyEntity
            {
                PrinterId = dto.PrinterId,
                StartDate = DateTime.SpecifyKind(dto.StartDate, DateTimeKind.Utc),
                EndDate = DateTime.SpecifyKind(dto.EndDate, DateTimeKind.Utc),
                WarrantyProvider = dto.WarrantyProvider,
                CoverageDetails = dto.CoverageDetails,
                Type = Enum.Parse<WarrantyType>(dto.Type),
                Status = WarrantyStatus.Active, // Default olarak Active
                ContractNumber = dto.ContractNumber,
                ContractValue = dto.ContractValue,
                ContactPerson = dto.ContactPerson,
                ContactPhone = dto.ContactPhone,
                ContactEmail = dto.ContactEmail,
                Notes = dto.Notes
                // CreatedAt ve UpdatedAt BaseEntity tarafından otomatik olarak set edilecek
            };

            var createdEntity = await _repository.AddAsync(entity);
            await _repository.SaveChangesAsync();

            return new WarrantyDto
            {
                Id = createdEntity.Id,
                PrinterId = createdEntity.PrinterId,
                StartDate = createdEntity.StartDate,
                EndDate = createdEntity.EndDate,
                WarrantyProvider = createdEntity.WarrantyProvider,
                CoverageDetails = createdEntity.CoverageDetails,
                Type = createdEntity.Type.ToString(),
                Status = createdEntity.Status.ToString(),
                ContractNumber = createdEntity.ContractNumber,
                ContractValue = createdEntity.ContractValue,
                ContactPerson = createdEntity.ContactPerson,
                ContactPhone = createdEntity.ContactPhone,
                ContactEmail = createdEntity.ContactEmail,
                Notes = createdEntity.Notes,
                CreatedAt = createdEntity.CreatedAt,
                UpdatedAt = createdEntity.UpdatedAt ?? DateTime.UtcNow
            };
        }

        public async Task<WarrantyDto> UpdateAsync(int id, UpdateWarrantyDto dto)
        {
            var entity = await _repository.GetByIdAsync(id);
            if (entity == null) return null;

            if (dto.StartDate.HasValue) entity.StartDate = DateTime.SpecifyKind(dto.StartDate.Value, DateTimeKind.Utc);
            if (dto.EndDate.HasValue) entity.EndDate = DateTime.SpecifyKind(dto.EndDate.Value, DateTimeKind.Utc);
            if (!string.IsNullOrEmpty(dto.WarrantyProvider)) entity.WarrantyProvider = dto.WarrantyProvider;
            if (!string.IsNullOrEmpty(dto.CoverageDetails)) entity.CoverageDetails = dto.CoverageDetails;
            if (!string.IsNullOrEmpty(dto.Type)) entity.Type = Enum.Parse<WarrantyType>(dto.Type);
            if (!string.IsNullOrEmpty(dto.Status)) entity.Status = Enum.Parse<WarrantyStatus>(dto.Status);
            if (!string.IsNullOrEmpty(dto.ContractNumber)) entity.ContractNumber = dto.ContractNumber;
            if (dto.ContractValue.HasValue) entity.ContractValue = dto.ContractValue.Value;
            if (!string.IsNullOrEmpty(dto.ContactPerson)) entity.ContactPerson = dto.ContactPerson;
            if (!string.IsNullOrEmpty(dto.ContactPhone)) entity.ContactPhone = dto.ContactPhone;
            if (!string.IsNullOrEmpty(dto.ContactEmail)) entity.ContactEmail = dto.ContactEmail;
            if (!string.IsNullOrEmpty(dto.Notes)) entity.Notes = dto.Notes;
            entity.SetUpdatedAt();

            await _repository.UpdateAsync(entity);
            await _repository.SaveChangesAsync();

            return new WarrantyDto
            {
                Id = entity.Id,
                PrinterId = entity.PrinterId,
                StartDate = entity.StartDate,
                EndDate = entity.EndDate,
                WarrantyProvider = entity.WarrantyProvider,
                CoverageDetails = entity.CoverageDetails,
                Type = entity.Type.ToString(),
                Status = entity.Status.ToString(),
                ContractNumber = entity.ContractNumber,
                ContractValue = entity.ContractValue,
                ContactPerson = entity.ContactPerson,
                ContactPhone = entity.ContactPhone,
                ContactEmail = entity.ContactEmail,
                Notes = entity.Notes,
                CreatedAt = entity.CreatedAt,
                UpdatedAt = entity.UpdatedAt ?? DateTime.UtcNow
            };
        }

        public async Task DeleteAsync(int id)
        {
            await _repository.DeleteAsync(id);
            await _repository.SaveChangesAsync();
        }

        public async Task<object> GetStatisticsAsync()
        {
            var entities = await _repository.GetAllAsync();
            
            return new
            {
                TotalWarranties = entities.Count(),
                ActiveWarranties = entities.Count(e => e.EndDate > DateTime.UtcNow),
                ExpiredWarranties = entities.Count(e => e.EndDate <= DateTime.UtcNow),
                AverageDuration = entities.Any() ? entities.Average(e => (e.EndDate - e.StartDate).Days) : 0
            };
        }
    }
} 