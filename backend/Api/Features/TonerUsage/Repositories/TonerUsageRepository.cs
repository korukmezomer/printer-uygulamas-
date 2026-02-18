using Api.Core;
using Api.Features.TonerUsage.Entities;

namespace Api.Features.TonerUsage.Repositories
{
    public class TonerUsageRepository : Repository<TonerUsageEntity>, IRepository<TonerUsageEntity>
    {
        public TonerUsageRepository(KozmetikAppDbContext context) : base(context)
        {
        }
    }
} 