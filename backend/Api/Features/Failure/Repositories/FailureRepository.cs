using Api.Core;
using Api.Features.Failure.Entities;

namespace Api.Features.Failure.Repositories
{
    public class FailureRepository : Repository<FailureEntity>, IFailureRepository
    {
        public FailureRepository(KozmetikAppDbContext context) : base(context)
        {
        }
    }
} 