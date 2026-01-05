using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace KlinikAPI.Models
{
    public class DoctorSchedule
    {
        [Key]
        public int ScheduleId { get; set; }
        
        [Required]
        public int DoctorId { get; set; }
        
        [Required]
        public int DayOfWeek { get; set; } // 1=Senin, 7=Minggu
        
        [Required]
        public TimeSpan StartTime { get; set; }
        
        [Required]
        public TimeSpan EndTime { get; set; }
        
        public bool IsActive { get; set; } = true;
        
        // Navigation Property
        [ForeignKey("DoctorId")]
        public Doctor? Doctor { get; set; }
    }
}