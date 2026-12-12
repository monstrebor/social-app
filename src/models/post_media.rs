use laravel::model::model;
use laravel::time::Timestamp;

#[model]
pub struct PostMedia {
    pub id: u64,
    pub post_id: u64,
    pub file_path: String,
    pub original_name: String,
    pub mime_type: String,
    pub media_type: String,
    pub file_size: i64,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}
