using Api.Core;
using Api.Features.Printer.Entities;
using Api.Features.Assignment.Entities;
using Api.Infrastructure;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace Api.Features.Printer.Repositories
{
    public class PrinterRepository : Repository<PrinterEntity>, IPrinterRepository
    {
        public PrinterRepository(KozmetikAppDbContext context) : base(context)
        {
        }

        public async Task<PrinterEntity?> GetBySerialNumberAsync(string serialNumber)
        {
            return await Context.Set<PrinterEntity>()
                .FirstOrDefaultAsync(p => p.SerialNumber == serialNumber);
        }

        public async Task<List<PrinterEntity>> GetByStatusAsync(PrinterStatus status)
        {
            return await Context.Set<PrinterEntity>()
                .Where(p => p.Status == status)
                .ToListAsync();
        }

        public async Task<List<PrinterEntity>> GetByLocationAsync(string departmentOrRoom)
        {
            return await Context.Set<PrinterEntity>()
                .Where(p => p.DepartmentOrRoom == departmentOrRoom)
                .ToListAsync();
        }

        public override async Task<IEnumerable<PrinterEntity>> GetAllAsync()
        {
            return await Context.Set<PrinterEntity>()
                .Include(p => p.PrinterModel)
                .Include(p => p.Supplier)
                .Include(p => p.Department)
                .ToListAsync();
        }

        public async Task<List<PrinterEntity>> GetUnassignedAsync()
        {
            // Aktif ataması olmayan yazıcıları getir
            var assignedPrinterIds = await Context.Set<AssignmentEntity>()
                .Where(a => a.Status == AssignmentStatus.Active)
                .Select(a => a.PrinterId)
                .ToListAsync();

            return await Context.Set<PrinterEntity>()
                .Include(p => p.PrinterModel)
                .Include(p => p.Supplier)
                .Include(p => p.Department)
                .Where(p => !assignedPrinterIds.Contains(p.Id) && p.IsActive)
                .ToListAsync();
        }

        public override async Task<PrinterEntity?> GetByIdAsync(int id)
        {
            return await Context.Set<PrinterEntity>()
                .Include(p => p.PrinterModel)
                .Include(p => p.Supplier)
                .Include(p => p.Department)
                .FirstOrDefaultAsync(p => p.Id == id);
        }
    }
} 