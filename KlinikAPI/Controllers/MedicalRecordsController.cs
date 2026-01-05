using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using KlinikAPI.Data;
using KlinikAPI.Models;

namespace KlinikAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class MedicalRecordsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public MedicalRecordsController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/MedicalRecords
        [HttpGet]
        public async Task<ActionResult<IEnumerable<MedicalRecord>>> GetMedicalRecords()
        {
            return await _context.MedicalRecords
                .OrderByDescending(m => m.CreatedAt)
                .ToListAsync();
        }

        // GET: api/MedicalRecords/5
        [HttpGet("{id}")]
        public async Task<ActionResult<MedicalRecord>> GetMedicalRecord(int id)
        {
            var medicalRecord = await _context.MedicalRecords.FindAsync(id);

            if (medicalRecord == null)
            {
                return NotFound();
            }

            return medicalRecord;
        }

        // GET: api/MedicalRecords/MyRecords
        [HttpGet("MyRecords")]
        public async Task<ActionResult<IEnumerable<MedicalRecord>>> GetMyRecords([FromQuery] int? userId, [FromQuery] string? phone)
        {
            if (!userId.HasValue && string.IsNullOrEmpty(phone))
            {
                return BadRequest("UserId or Phone is required");
            }

            var query = _context.MedicalRecords.AsQueryable();

            if (userId.HasValue)
            {
                query = query.Where(m => m.UserId == userId);
            }
            else if (!string.IsNullOrEmpty(phone))
            {
                query = query.Where(m => m.PatientPhone == phone);
            }

            return await query.OrderByDescending(m => m.CreatedAt).ToListAsync();
        }

        // POST: api/MedicalRecords
        [HttpPost]
        public async Task<ActionResult<MedicalRecord>> PostMedicalRecord(MedicalRecord medicalRecord)
        {
            medicalRecord.CreatedAt = DateTime.Now;
            _context.MedicalRecords.Add(medicalRecord);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetMedicalRecord), new { id = medicalRecord.Id }, medicalRecord);
        }

        // DELETE: api/MedicalRecords/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteMedicalRecord(int id)
        {
            var medicalRecord = await _context.MedicalRecords.FindAsync(id);
            if (medicalRecord == null)
            {
                return NotFound();
            }

            _context.MedicalRecords.Remove(medicalRecord);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}
