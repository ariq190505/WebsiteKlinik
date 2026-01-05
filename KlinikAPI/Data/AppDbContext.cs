using Microsoft.EntityFrameworkCore;
using KlinikAPI.Models;

namespace KlinikAPI.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        // DbSets untuk semua tabel
        public DbSet<User> Users { get; set; }
        public DbSet<Doctor> Doctors { get; set; }
        public DbSet<DoctorSchedule> DoctorSchedules { get; set; }
        public DbSet<Booking> Bookings { get; set; }
        public DbSet<Service> Services { get; set; }
        public DbSet<Supplier> Suppliers { get; set; }
        public DbSet<Medicine> Medicines { get; set; }
        public DbSet<PurchaseOrder> PurchaseOrders { get; set; }
        public DbSet<PurchaseOrderDetail> PurchaseOrderDetails { get; set; }
        public DbSet<MedicineSale> MedicineSales { get; set; }
        public DbSet<MedicineSaleDetail> MedicineSaleDetails { get; set; }
        public DbSet<Article> Articles { get; set; }
        public DbSet<MedicalRecord> MedicalRecords { get; set; }
        public DbSet<Payment> Payments { get; set; }
        public DbSet<PaymentItem> PaymentItems { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Konfigurasi relasi dan constraints tambahan jika diperlukan

            // Contoh: Set cascade delete untuk detail tables
            modelBuilder.Entity<PurchaseOrderDetail>()
                .HasOne(d => d.PurchaseOrder)
                .WithMany(p => p.Details)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<MedicineSaleDetail>()
                .HasOne(d => d.Sale)
                .WithMany(s => s.Details)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<DoctorSchedule>()
                .HasOne(s => s.Doctor)
                .WithMany(d => d.Schedules)
                .OnDelete(DeleteBehavior.Cascade);

            // Cascade delete for MedicalRecords when Booking is deleted
            modelBuilder.Entity<MedicalRecord>()
                .HasOne(m => m.Booking)
                .WithMany()
                .HasForeignKey(m => m.BookingId)
                .OnDelete(DeleteBehavior.Cascade);

            // Set precision untuk decimal fields (opsional, sudah di set di Models)
            modelBuilder.Entity<Medicine>()
                .Property(m => m.PurchasePrice)
                .HasPrecision(18, 2);

            modelBuilder.Entity<Medicine>()
                .Property(m => m.SellingPrice)
                .HasPrecision(18, 2);

            // Unique constraint untuk username
            modelBuilder.Entity<User>()
                .HasIndex(u => u.Username)
                .IsUnique();
        }
    }
}