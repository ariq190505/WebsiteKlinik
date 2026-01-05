using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace KlinikAPI.Models
{
    public class MedicalRecord
    {
        [Key]
        public int Id { get; set; }

        public int? BookingId { get; set; } // Optional link to a specific booking

        [Required]
        [MaxLength(100)]
        public string PatientName { get; set; } = string.Empty;

        [Required]
        [MaxLength(20)]
        public string PatientPhone { get; set; } = string.Empty;

        [Required]
        public string Subjective { get; set; } = string.Empty;

        [Required]
        public string Objective { get; set; } = string.Empty;

        [Required]
        public string Assessment { get; set; } = string.Empty;

        [Required]
        public string Plan { get; set; } = string.Empty;

        public DateTime CreatedAt { get; set; } = DateTime.Now;

        // Navigation Properties
        [ForeignKey("BookingId")]
        public Booking? Booking { get; set; }

        public int? UserId { get; set; }
        [ForeignKey("UserId")]
        public User? User { get; set; }
    }
}
