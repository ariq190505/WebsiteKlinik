using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace KlinikAPI.Models
{
    public class MedicineSaleDetail
    {
        [Key]
        public int DetailId { get; set; }
        
        [Required]
        public int SaleId { get; set; }
        
        [Required]
        public int MedicineId { get; set; }
        
        [Required]
        public int Quantity { get; set; }
        
        [Required]
        [Column(TypeName = "decimal(18,2)")]
        public decimal PricePerUnit { get; set; }
        
        [Required]
        [Column(TypeName = "decimal(18,2)")]
        public decimal Subtotal { get; set; }
        
        // Navigation Properties
        [ForeignKey("SaleId")]
        public MedicineSale? Sale { get; set; }
        
        [ForeignKey("MedicineId")]
        public Medicine? Medicine { get; set; }
    }
}