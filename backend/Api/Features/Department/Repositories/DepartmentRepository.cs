using Api.Core;
using Api.Features.Department.Entities;

namespace Api.Features.Department.Repositories
{
    public class DepartmentRepository : Repository<DepartmentEntity>, IRepository<DepartmentEntity>
    {
        public DepartmentRepository(KozmetikAppDbContext context) : base(context) { }
    }
} 