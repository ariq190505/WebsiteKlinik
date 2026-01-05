using KlinikAPI.Models;

namespace KlinikAPI.Data
{
    public static class DbSeeder
    {
        public static void Seed(AppDbContext context)
        {
            // 1. Seed Admin
            if (!context.Users.Any(u => u.Username == "admin" || u.Email == "admin@klinik.com"))
            {
                var admin = new User
                {
                    Username = "admin",
                    Email = "admin@klinik.com",
                    PasswordHash = BCrypt.Net.BCrypt.HashPassword("admin123"),
                    Role = "Admin",
                    IsActive = true,
                    CreatedAt = DateTime.Now
                };
                context.Users.Add(admin);
            }

            // 2. Seed Doctors
            if (!context.Doctors.Any())
            {
                var doctors = new List<Doctor>
                {
                    new Doctor { Name = "dr. Budi Santoso", Specialization = "Umum", Phone = "081234567890", Email = "budi@klinik.com", IsActive = true, CreatedAt = DateTime.Now },
                    new Doctor { Name = "dr. Siti Aminah", Specialization = "Gigi", Phone = "081298765432", Email = "siti@klinik.com", IsActive = true, CreatedAt = DateTime.Now },
                    new Doctor { Name = "dr. Andi Wijaya", Specialization = "Anak", Phone = "081211223344", Email = "andi@klinik.com", IsActive = true, CreatedAt = DateTime.Now }
                };
                context.Doctors.AddRange(doctors);
            }
            
            context.SaveChanges();
        }
    }
}
