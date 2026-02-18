using Api.Core;
using Api.Features.CostAnalysis.Entities;
using Microsoft.EntityFrameworkCore;

namespace Api.Features.CostAnalysis.Repositories
{
    public class CostAnalysisRepository : Repository<CostAnalysisEntity>, IRepository<CostAnalysisEntity>
    {
        public CostAnalysisRepository(KozmetikAppDbContext context) : base(context) { }

        public override async Task<IEnumerable<CostAnalysisEntity>> GetAllAsync()
        {
            return await Context.Set<CostAnalysisEntity>()
                .Include(ca => ca.Printer)
                .ThenInclude(p => p.PrinterModel)
                .Include(ca => ca.Printer)
                .ThenInclude(p => p.Department)
                .Include(ca => ca.Printer)
                .ThenInclude(p => p.Assignments)
                .ThenInclude(a => a.Department)
                .ToListAsync();
        }

        public override async Task<CostAnalysisEntity?> GetByIdAsync(int id)
        {
            return await Context.Set<CostAnalysisEntity>()
                .Include(ca => ca.Printer)
                .ThenInclude(p => p.PrinterModel)
                .Include(ca => ca.Printer)
                .ThenInclude(p => p.Department)
                .Include(ca => ca.Printer)
                .ThenInclude(p => p.Assignments)
                .ThenInclude(a => a.Department)
                .FirstOrDefaultAsync(ca => ca.Id == id);
        }
    }
} 