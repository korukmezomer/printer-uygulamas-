using Api.Core;
using Api.Features.Supplier.Entities;
using Api.Infrastructure;
using Microsoft.EntityFrameworkCore;

namespace Api.Features.Supplier.Repositories
{
    public class SupplierRepository : Repository<SupplierEntity>, ISupplierRepository
    {
        public SupplierRepository(KozmetikAppDbContext context) : base(context)
        {
        }

        public override async Task<IEnumerable<SupplierEntity>> GetAllAsync()
        {
            return await _context.Suppliers
                .Include(s => s.Printers)
                .Include(s => s.SpareParts)
                .Include(s => s.TonerUsages)
                .ToListAsync();
        }

        public override async Task<SupplierEntity?> GetByIdAsync(int id)
        {
            return await _context.Suppliers
                .Include(s => s.Printers)
                .Include(s => s.SpareParts)
                .Include(s => s.TonerUsages)
                .FirstOrDefaultAsync(s => s.Id == id);
        }

        public override async Task<SupplierEntity> AddAsync(SupplierEntity entity)
        {
            var result = await _context.Suppliers.AddAsync(entity);
            await _context.SaveChangesAsync();
            return result.Entity;
        }

        public override async Task<SupplierEntity?> UpdateAsync(SupplierEntity entity)
        {
            _context.Suppliers.Update(entity);
            await _context.SaveChangesAsync();
            return entity;
        }

        public override async Task DeleteAsync(int id)
        {
            var entity = await GetByIdAsync(id);
            if (entity != null)
            {
                _context.Suppliers.Remove(entity);
                await _context.SaveChangesAsync();
            }
        }

        public async Task<IEnumerable<SupplierEntity>> GetByTypeAsync(SupplierType type)
        {
            return await _context.Suppliers
                .Where(s => s.Type == type)
                .ToListAsync();
        }

        public async Task<int> GetActiveSupplierCountAsync()
        {
            return await _context.Suppliers.CountAsync(s => s.IsActive);
        }

        public async Task<decimal> GetTotalSpentAsync(int supplierId)
        {
            var supplier = await GetByIdAsync(supplierId);
            if (supplier == null) return 0;
            var printerCost = supplier.Printers.Sum(p => p.PurchasePrice);
            var partCost = supplier.SpareParts.Sum(sp => sp.UnitCost * sp.CurrentStock);
            var tonerCost = supplier.TonerUsages.Sum(t => t.TonerCost);
            return printerCost + partCost + tonerCost;
        }
    }
} 