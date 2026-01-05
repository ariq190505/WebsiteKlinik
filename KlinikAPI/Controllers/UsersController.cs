using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using KlinikAPI.Data;
using KlinikAPI.Models;
using BCrypt.Net;

namespace KlinikAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UsersController : ControllerBase
    {
        private readonly AppDbContext _context;

        public UsersController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/Users/Patients
        [HttpGet("Patients")]
        public async Task<ActionResult<IEnumerable<object>>> GetPatients()
        {
            var patients = await _context.Users
                .Where(u => u.Role == "Patient")
                .Select(u => new
                {
                    u.UserId,
                    u.Username,
                    u.Email,
                    u.Phone,
                    u.CreatedAt,
                    u.IsActive
                })
                .OrderByDescending(u => u.CreatedAt)
                .ToListAsync();

            return Ok(patients);
        }

        // POST: api/Users/Patients
        [HttpPost("Patients")]
        public async Task<ActionResult<User>> CreatePatient(CreatePatientDto request)
        {
            if (await _context.Users.AnyAsync(u => u.Email == request.Email))
            {
                return BadRequest("Email sudah terdaftar.");
            }

            string passwordHash = BCrypt.Net.BCrypt.HashPassword(request.Password);

            var user = new User
            {
                Username = request.Name,
                Email = request.Email,
                Phone = request.Phone,
                PasswordHash = passwordHash,
                Role = "Patient",
                IsActive = true,
                CreatedAt = DateTime.Now
            };

            _context.Users.Add(user);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetPatients), new { id = user.UserId }, new { message = "Akun pasien berhasil dibuat" });
        }
    }

    public class CreatePatientDto
    {
        public string Name { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string Phone { get; set; } = string.Empty;
        public string Password { get; set; } = string.Empty;
    }
}
