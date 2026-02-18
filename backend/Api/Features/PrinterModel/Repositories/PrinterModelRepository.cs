using Api.Core;
using Api.Features.PrinterModel.Entities;
using Api.Infrastructure;
using Microsoft.EntityFrameworkCore;

namespace Api.Features.PrinterModel.Repositories
{
    public class PrinterModelRepository : Repository<PrinterModelEntity>, IPrinterModelRepository
    {
        public PrinterModelRepository(KozmetikAppDbContext context) : base(context)
        {
        }

        public override async Task<IEnumerable<PrinterModelEntity>> GetAllAsync()
        {
            return await _context.Set<PrinterModelEntity>()
                .Include(p => p.Printers)
                .Include(p => p.CompatibleSpareParts)
                .Where(p => p.IsActive)
                .ToListAsync();
        }

        public override async Task<PrinterModelEntity?> GetByIdAsync(int id)
        {
            return await _context.Set<PrinterModelEntity>()
                .Include(p => p.Printers)
                    .ThenInclude(pr => pr.TonerUsages)
                .Include(p => p.Printers)
                    .ThenInclude(pr => pr.SparePartUsages)
                .Include(p => p.Printers)
                    .ThenInclude(pr => pr.Maintenances)
                .Include(p => p.Printers)
                    .ThenInclude(pr => pr.Failures)
                .Include(p => p.CompatibleSpareParts)
                .FirstOrDefaultAsync(p => p.Id == id && p.IsActive);
        }
    }
} 