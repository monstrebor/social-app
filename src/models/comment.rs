use laravel::model::model;
use laravel::time::Timestamp;

#[model]
pub struct Comment {
    pub id: u64,
    pub post_id: u64,
    pub user_id: u64,
    pub parent_comment_id: Option<u64>,
    pub content: String,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}