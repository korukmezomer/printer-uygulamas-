using Api.Core;
using Api.Features.SparePart.Entities;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using System.Threading.Tasks;
using System.Linq;

namespace Api.Features.SparePart.Repositories;

public interface ISparePartRepository : IRepository<SparePartEntity>
{
    Task<IEnumerable<SparePartEntity>> GetBySupplierIdAsync(int supplierId);
    Task<IEnumerable<SparePartEntity>> GetByPrinterModelIdAsync(int printerModelId);
    Task<IEnumerable<SparePartEntity>> GetLowStockItemsAsync(int threshold = 10);
    Task<IEnumerable<SparePartEntity>> GetExpiredItemsAsync();
    Task<IEnumerable<SparePartEntity>> GetByCategoryAsync(string category);
    Task<SparePartEntity?> GetByPartNumberAsync(string partNumber);
    Task<IEnumerable<SparePartEntity>> SearchAsync(string searchTerm);
    Task<Dictionary<string, int>> GetStockLevelsAsync();
    Task<decimal> GetTotalInventoryValueAsync();
    Task<IEnumerable<SparePartEntity>> GetMostUsedPartsAsync(int count = 10);
    Task<IEnumerable<SparePartEntity>> GetPartsNeedingReorderAsync();
}

public class SparePartRepository : Repository<SparePartEntity>, ISparePartRepository
{
    public SparePartRepository(KozmetikAppDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<SparePartEntity>> GetBySupplierIdAsync(int supplierId)
    {
        return await _context.SpareParts
            .Include(sp => sp.Supplier)
            .Include(sp => sp.ForPrinterModel)
            .Where(sp => sp.SupplierId == supplierId)
            .OrderBy(sp => sp.Name)
            .ToListAsync();
    }

    public async Task<IEnumerable<SparePartEntity>> GetByPrinterModelIdAsync(int printerModelId)
    {
        return await _context.SpareParts
            .Include(sp => sp.Supplier)
            .Include(sp => sp.ForPrinterModel)
            .Where(sp => sp.ForPrinterModelId == printerModelId)
            .OrderBy(sp => sp.Name)
            .ToListAsync();
    }

    public async Task<IEnumerable<SparePartEntity>> GetLowStockItemsAsync(int threshold = 10)
    {
        return await _context.SpareParts
            .Include(sp => sp.Supplier)
            .Include(sp => sp.ForPrinterModel)
            .Where(sp => sp.CurrentStock <= threshold)
            .OrderBy(sp => sp.CurrentStock)
            .ToListAsync();
    }

    public async Task<IEnumerable<SparePartEntity>> GetExpiredItemsAsync()
    {
        // SparePartEntity'de ExpiryDate property'si yok, boş liste döndürüyoruz
        return await Task.FromResult(Enumerable.Empty<SparePartEntity>());
    }

    public async Task<IEnumerable<SparePartEntity>> GetByCategoryAsync(string category)
    {
        return await _context.SpareParts
            .Include(sp => sp.Supplier)
            .Include(sp => sp.ForPrinterModel)
            .Where(sp => sp.Type.ToString() == category)
            .OrderBy(sp => sp.Name)
            .ToListAsync();
    }

    public async Task<SparePartEntity?> GetByPartNumberAsync(string partNumber)
    {
        return await _context.SpareParts
            .Include(sp => sp.Supplier)
            .Include(sp => sp.ForPrinterModel)
            .FirstOrDefaultAsync(sp => sp.PartNumber == partNumber);
    }

    public async Task<IEnumerable<SparePartEntity>> SearchAsync(string searchTerm)
    {
        var term = searchTerm.ToLower();
        return await _context.SpareParts
            .Include(sp => sp.Supplier)
            .Include(sp => sp.ForPrinterModel)
            .Where(sp => sp.Name.ToLower().Contains(term) ||
                        sp.PartNumber.ToLower().Contains(term) ||
                        (sp.Description != null && sp.Description.ToLower().Contains(term)) ||
                        sp.Type.ToString().ToLower().Contains(term))
            .OrderBy(sp => sp.Name)
            .ToListAsync();
    }

    public async Task<Dictionary<string, int>> GetStockLevelsAsync()
    {
        return await _context.SpareParts
            .GroupBy(sp => sp.Type.ToString())
            .Select(g => new { Category = g.Key, TotalStock = g.Sum(sp => sp.CurrentStock) })
            .ToDictionaryAsync(x => x.Category, x => x.TotalStock);
    }

    public async Task<decimal> GetTotalInventoryValueAsync()
    {
        return await _context.SpareParts
            .SumAsync(sp => sp.CurrentStock * sp.UnitCost);
    }

    public async Task<IEnumerable<SparePartEntity>> GetMostUsedPartsAsync(int count = 10)
    {
        return await _context.SpareParts
            .Include(sp => sp.Supplier)
            .Include(sp => sp.ForPrinterModel)
            .OrderByDescending(sp => sp.Usages.Count)
            .Take(count)
            .ToListAsync();
    }

    public async Task<IEnumerable<SparePartEntity>> GetPartsNeedingReorderAsync()
    {
        return await _context.SpareParts
            .Include(sp => sp.Supplier)
            .Include(sp => sp.ForPrinterModel)
            .Where(sp => sp.CurrentStock <= sp.MinStockLevel)
            .OrderBy(sp => sp.CurrentStock)
            .ToListAsync();
    }

    public override async Task<SparePartEntity?> GetByIdAsync(int id)
    {
        return await _context.SpareParts
            .FirstOrDefaultAsync(sp => sp.Id == id);
    }

    public override async Task<IEnumerable<SparePartEntity>> GetAllAsync()
    {
        return await _context.SpareParts
            .OrderByDescending(sp => sp.Id)
            .ToListAsync();
    }
} 