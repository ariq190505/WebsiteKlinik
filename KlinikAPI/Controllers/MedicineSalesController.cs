using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using KlinikAPI.Data;
using KlinikAPI.Models;

namespace KlinikAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class MedicineSalesController : ControllerBase
    {
        private readonly AppDbContext _context;

        public MedicineSalesController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/MedicineSales
        [HttpGet]
        public async Task<ActionResult<IEnumerable<MedicineSale>>> GetMedicineSales()
        {
            return await _context.MedicineSales
                .Include(s => s.Details)
                    .ThenInclude(d => d.Medicine)
                .OrderByDescending(s => s.SaleDate)
                .ToListAsync();
        }

        // GET: api/MedicineSales/5
        [HttpGet("{id}")]
        public async Task<ActionResult<MedicineSale>> GetMedicineSale(int id)
        {
            var sale = await _context.MedicineSales
                .Include(s => s.Details)
                    .ThenInclude(d => d.Medicine)
                .FirstOrDefaultAsync(s => s.SaleId == id);

            if (sale == null)
            {
                return NotFound();
            }

            return sale;
        }

        // POST: api/MedicineSales
        [HttpPost]
        public async Task<ActionResult<MedicineSale>> PostMedicineSale(MedicineSale sale)
        {
            // Validate stock availability
            foreach (var detail in sale.Details)
            {
                var medicine = await _context.Medicines.FindAsync(detail.MedicineId);
                if (medicine == null)
                {
                    return BadRequest($"Medicine with ID {detail.MedicineId} not found");
                }
                
                if (medicine.Stock < detail.Quantity)
                {
                    return BadRequest($"Insufficient stock for {medicine.Name}. Available: {medicine.Stock}, Requested: {detail.Quantity}");
                }
            }

            // Calculate total
            sale.TotalAmount = sale.Details.Sum(d => d.Subtotal);
            
            _context.MedicineSales.Add(sale);
            
            // Update medicine stock
            foreach (var detail in sale.Details)
            {
                var medicine = await _context.Medicines.FindAsync(detail.MedicineId);
                if (medicine != null)
                {
                    medicine.Stock -= detail.Quantity;
                    medicine.UpdatedAt = DateTime.Now;
                }
            }
            
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetMedicineSale), new { id = sale.SaleId }, sale);
        }

        // DELETE: api/MedicineSales/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteMedicineSale(int id)
        {
            var sale = await _context.MedicineSales
                .Include(s => s.Details)
                .FirstOrDefaultAsync(s => s.SaleId == id);
                
            if (sale == null)
            {
                return NotFound();
            }

            // Return stock
            foreach (var detail in sale.Details)
            {
                var medicine = await _context.Medicines.FindAsync(detail.MedicineId);
                if (medicine != null)
                {
                    medicine.Stock += detail.Quantity;
                    medicine.UpdatedAt = DateTime.Now;
                }
            }

            _context.MedicineSales.Remove(sale);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}
