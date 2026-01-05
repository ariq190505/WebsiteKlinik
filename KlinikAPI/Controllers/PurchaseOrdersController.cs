using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using KlinikAPI.Data;
using KlinikAPI.Models;

namespace KlinikAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PurchaseOrdersController : ControllerBase
    {
        private readonly AppDbContext _context;

        public PurchaseOrdersController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/PurchaseOrders
        [HttpGet]
        public async Task<ActionResult<IEnumerable<PurchaseOrder>>> GetPurchaseOrders()
        {
            return await _context.PurchaseOrders
                .Include(p => p.Supplier)
                .Include(p => p.Details)
                    .ThenInclude(d => d.Medicine)
                .OrderByDescending(p => p.PurchaseDate)
                .ToListAsync();
        }

        // GET: api/PurchaseOrders/5
        [HttpGet("{id}")]
        public async Task<ActionResult<PurchaseOrder>> GetPurchaseOrder(int id)
        {
            var purchaseOrder = await _context.PurchaseOrders
                .Include(p => p.Supplier)
                .Include(p => p.Details)
                    .ThenInclude(d => d.Medicine)
                .FirstOrDefaultAsync(p => p.PurchaseId == id);

            if (purchaseOrder == null)
            {
                return NotFound();
            }

            return purchaseOrder;
        }

        // POST: api/PurchaseOrders
        [HttpPost]
        public async Task<ActionResult<PurchaseOrder>> PostPurchaseOrder(CreatePurchaseOrderDto dto)
        {
            // 1. Find or Create Supplier
            var supplier = await _context.Suppliers
                .FirstOrDefaultAsync(s => s.Name == dto.SupplierName);

            if (supplier == null)
            {
                supplier = new Supplier
                {
                    Name = dto.SupplierName,
                    Phone = dto.SupplierPhone ?? "",
                    Address = "-", // Default
                    IsActive = true
                };
                _context.Suppliers.Add(supplier);
                await _context.SaveChangesAsync();
            }

            // 2. Create PurchaseOrder
            var purchaseOrder = new PurchaseOrder
            {
                SupplierId = supplier.SupplierId,
                PurchaseDate = dto.PurchaseDate,
                Notes = dto.Notes,
                TotalAmount = dto.TotalAmount,
                Details = new List<PurchaseOrderDetail>()
            };

            // 3. Process Details
            foreach (var item in dto.Details)
            {
                var detail = new PurchaseOrderDetail
                {
                    MedicineId = item.MedicineId,
                    Quantity = item.Quantity,
                    PricePerUnit = item.PricePerUnit,
                    Subtotal = item.Subtotal
                };
                purchaseOrder.Details.Add(detail);

                // 4. Update Stock
                var medicine = await _context.Medicines.FindAsync(item.MedicineId);
                if (medicine != null)
                {
                    medicine.Stock += item.Quantity;
                    medicine.UpdatedAt = DateTime.Now;
                }
            }

            _context.PurchaseOrders.Add(purchaseOrder);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetPurchaseOrder), new { id = purchaseOrder.PurchaseId }, purchaseOrder);
        }

        // DELETE: api/PurchaseOrders/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeletePurchaseOrder(int id)
        {
            var purchaseOrder = await _context.PurchaseOrders
                .Include(p => p.Details)
                .FirstOrDefaultAsync(p => p.PurchaseId == id);
                
            if (purchaseOrder == null)
            {
                return NotFound();
            }

            _context.PurchaseOrders.Remove(purchaseOrder);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }

    public class CreatePurchaseOrderDto
    {
        public string SupplierName { get; set; } = string.Empty;
        public string? SupplierPhone { get; set; }
        public DateTime PurchaseDate { get; set; }
        public string? Notes { get; set; }
        public decimal TotalAmount { get; set; }
        public List<PurchaseOrderDetailDto> Details { get; set; } = new();
    }

    public class PurchaseOrderDetailDto
    {
        public int MedicineId { get; set; }
        public int Quantity { get; set; }
        public decimal PricePerUnit { get; set; }
        public decimal Subtotal { get; set; }
    }
}