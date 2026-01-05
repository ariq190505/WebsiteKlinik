using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using KlinikAPI.Data;
using KlinikAPI.Models;

namespace KlinikAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PaymentsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public PaymentsController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/Payments
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Payment>>> GetPayments()
        {
            return await _context.Payments
                .Include(p => p.Booking)
                .ThenInclude(b => b.Doctor)
                .Include(p => p.Items)
                .OrderByDescending(p => p.CreatedAt)
                .ToListAsync();
        }

        // GET: api/Payments/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Payment>> GetPayment(int id)
        {
            var payment = await _context.Payments
                .Include(p => p.Booking)
                .ThenInclude(b => b.Doctor)
                .Include(p => p.Items)
                .FirstOrDefaultAsync(p => p.PaymentId == id);

            if (payment == null)
            {
                return NotFound();
            }

            return payment;
        }

        // GET: api/Payments/MyPayments
        [HttpGet("MyPayments")]
        public async Task<ActionResult<IEnumerable<Payment>>> GetMyPayments([FromQuery] int? userId, [FromQuery] string? phone)
        {
            if (!userId.HasValue && string.IsNullOrEmpty(phone))
            {
                return BadRequest("UserId or Phone is required");
            }

            var query = _context.Payments
                .Include(p => p.Booking)
                .Include(p => p.Items)
                .AsQueryable();

            if (userId.HasValue)
            {
                query = query.Where(p => p.Booking.UserId == userId);
            }
            else if (!string.IsNullOrEmpty(phone))
            {
                query = query.Where(p => p.Booking.PatientPhone == phone);
            }

            return await query.OrderByDescending(p => p.CreatedAt).ToListAsync();
        }

        // POST: api/Payments
        [HttpPost]
        public async Task<ActionResult<Payment>> CreatePayment(CreatePaymentRequest request)
        {
            using var transaction = await _context.Database.BeginTransactionAsync();
            try
            {
                // 1. Create Payment Record
                var payment = new Payment
                {
                    BookingId = request.BookingId,
                    TotalAmount = request.Items.Sum(i => i.Quantity * i.Price),
                    PaymentMethod = request.PaymentMethod,
                    Status = "Paid", // Assuming immediate payment for now, or "Pending"
                    CreatedAt = DateTime.Now
                };

                _context.Payments.Add(payment);
                await _context.SaveChangesAsync();

                // 2. Add Payment Items & Deduct Stock
                foreach (var itemDto in request.Items)
                {
                    var paymentItem = new PaymentItem
                    {
                        PaymentId = payment.PaymentId,
                        Description = itemDto.Description,
                        Quantity = itemDto.Quantity,
                        Price = itemDto.Price,
                        Total = itemDto.Quantity * itemDto.Price,
                        MedicineId = itemDto.MedicineId
                    };
                    _context.PaymentItems.Add(paymentItem);

                    // Deduct Stock if it's a medicine
                    if (itemDto.MedicineId.HasValue)
                    {
                        var medicine = await _context.Medicines.FindAsync(itemDto.MedicineId.Value);
                        if (medicine != null)
                        {
                            if (medicine.Stock < itemDto.Quantity)
                            {
                                throw new Exception($"Stok obat '{medicine.Name}' tidak cukup.");
                            }
                            medicine.Stock -= itemDto.Quantity;
                            _context.Medicines.Update(medicine);
                        }
                    }
                }

                // 3. Update Booking Status to Completed
                var booking = await _context.Bookings.FindAsync(request.BookingId);
                if (booking != null)
                {
                    booking.Status = "Completed";
                    _context.Bookings.Update(booking);
                }

                await _context.SaveChangesAsync();
                await transaction.CommitAsync();

                return CreatedAtAction(nameof(GetPayment), new { id = payment.PaymentId }, payment);

            }
            catch (Exception ex)
            {
                await transaction.RollbackAsync();
                return BadRequest(new { message = ex.Message });
            }
        }
    }

    public class CreatePaymentRequest
    {
        public int BookingId { get; set; }
        public string PaymentMethod { get; set; } = "Cash";
        public List<PaymentItemDto> Items { get; set; } = new();
    }

    public class PaymentItemDto
    {
        public string Description { get; set; } = string.Empty;
        public int Quantity { get; set; }
        public decimal Price { get; set; }
        public int? MedicineId { get; set; }
    }
}
