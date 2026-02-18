using Api.Core;
using Api.Features.Assignment.Entities;

namespace Api.Features.Assignment.Repositories
{
    public class AssignmentRepository : Repository<AssignmentEntity>, IRepository<AssignmentEntity>
    {
        public AssignmentRepository(KozmetikAppDbContext context) : base(context)
        {
        }
    }
} 