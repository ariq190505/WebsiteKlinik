using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace KlinikAPI.Models
{
    public class PurchaseOrderDetail
    {
        [Key]
        public int DetailId { get; set; }
        
        [Required]
        public int PurchaseId { get; set; }
        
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
        [ForeignKey("PurchaseId")]
        public PurchaseOrder? PurchaseOrder { get; set; }
        
        [ForeignKey("MedicineId")]
        public Medicine? Medicine { get; set; }
    }
}