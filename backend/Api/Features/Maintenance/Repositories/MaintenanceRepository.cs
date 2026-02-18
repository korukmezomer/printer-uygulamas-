using Api.Core;
using Api.Features.Maintenance.Entities;

namespace Api.Features.Maintenance.Repositories
{
    public class MaintenanceRepository : Repository<MaintenanceEntity>, IMaintenanceRepository
    {
        public MaintenanceRepository(KozmetikAppDbContext context) : base(context)
        {
        }
    }
} 