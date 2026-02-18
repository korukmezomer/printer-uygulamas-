using Api.Core;
using Api.Features.Warranty.Entities;
using Api.Infrastructure;
using Microsoft.EntityFrameworkCore;

namespace Api.Features.Warranty.Repositories
{
    public class WarrantyRepository : Repository<WarrantyEntity>, IRepository<WarrantyEntity>
    {
        public WarrantyRepository(KozmetikAppDbContext context) : base(context) { }

        public override async Task<IEnumerable<WarrantyEntity>> GetAllAsync()
        {
            return await _context.Set<WarrantyEntity>()
                .Include(w => w.Printer)
                    .ThenInclude(p => p.PrinterModel)
                .Include(w => w.WarrantyMaintenances)
                .Where(w => w.IsActive)
                .ToListAsync();
        }

        public override async Task<WarrantyEntity?> GetByIdAsync(int id)
        {
            return await _context.Set<WarrantyEntity>()
                .Include(w => w.Printer)
                    .ThenInclude(p => p.PrinterModel)
                .Include(w => w.WarrantyMaintenances)
                .FirstOrDefaultAsync(w => w.Id == id && w.IsActive);
        }
    }
} 