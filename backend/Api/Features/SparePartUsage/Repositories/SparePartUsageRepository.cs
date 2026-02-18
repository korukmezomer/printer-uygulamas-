using Api.Core;
using Api.Features.SparePartUsage.Entities;
using Microsoft.EntityFrameworkCore;

namespace Api.Features.SparePartUsage.Repositories;

public interface ISparePartUsageRepository : IRepository<SparePartUsageEntity>
{
    // Only basic CRUD from IRepository
}

public class SparePartUsageRepository : Repository<SparePartUsageEntity>, ISparePartUsageRepository
{
    public SparePartUsageRepository(KozmetikAppDbContext context) : base(context)
    {
    }

    public override async Task<SparePartUsageEntity?> GetByIdAsync(int id)
    {
        return await _dbSet
            .Include(spu => spu.SparePart)
            .Include(spu => spu.Printer)
                .ThenInclude(p => p.PrinterModel)
            .FirstOrDefaultAsync(spu => spu.Id == id);
    }

    public override async Task<IEnumerable<SparePartUsageEntity>> GetAllAsync()
    {
        return await _dbSet
            .Include(spu => spu.SparePart)
            .Include(spu => spu.Printer)
                .ThenInclude(p => p.PrinterModel)
            .ToListAsync();
    }
} 