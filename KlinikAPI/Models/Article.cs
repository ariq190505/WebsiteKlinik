using System.ComponentModel.DataAnnotations;

namespace KlinikAPI.Models
{
    public class Article
    {
        [Key]
        public int ArticleId { get; set; }
        
        [Required]
        [MaxLength(200)]
        public string Title { get; set; } = string.Empty;
        
        [Required]
        public string Content { get; set; } = string.Empty;
        
        [MaxLength(100)]
        public string? Author { get; set; }
        
        public DateTime? PublishedDate { get; set; }
        
        public bool IsPublished { get; set; } = false;
        
        public DateTime CreatedAt { get; set; } = DateTime.Now;
        
        public DateTime UpdatedAt { get; set; } = DateTime.Now;
    }
}