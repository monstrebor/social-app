
use laravel::model::create;
use laravel::prelude::*;
use laravel::storage;
use serde::Serialize;

use crate::models::{Comment, Post, User};

#[derive(Serialize)]
pub struct CommentResource {
    pub id: u64,

    #[serde(rename = "postId")]
    pub post_id: u64,

    #[serde(rename = "userId")]
    pub user_id: u64,

    #[serde(rename = "parentCommentId")]
    pub parent_comment_id: Option<u64>,

    pub name: String,
    pub avatar: String,

    #[serde(rename = "avatarPhoto")]
    pub avatar_photo: Option<String>,

    pub content: String,
    pub time: String,
}

fn get_initials(name: &str) -> String {
    let initials: String = name
        .split_whitespace()
        .filter_map(|part| part.chars().next())
        .take(2)
        .flat_map(char::to_uppercase)
        .collect();

    if initials.is_empty() {
        "U".to_string()
    } else {
        initials
    }
}

// Input for creating comments and replies.
#[laravel::input]
#[validate(authenticated)]
pub struct StoreComment {
    #[validate(required, max_length(2000))]
    pub content: String,

    #[serde(rename = "parentCommentId")]
    pub parent_comment_id: Option<u64>,
}

// GET /posts/{post}/comments
pub async fn index(
    post: Post,
) -> laravel::Result<Json<Vec<CommentResource>>> {
    let database_comments = Comment::query()
        .filter(Comment::post_id.eq(post.id))
        .order_by(Comment::created_at.asc())
        .get()
        .await?;

    let mut comments = Vec::new();

    for comment in database_comments {
        let user = User::query()
            .filter(User::id.eq(comment.user_id))
            .get()
            .await?
            .into_iter()
            .next();

        let Some(user) = user else {
            continue;
        };

        let avatar_photo = match &user.profile_photo {
            Some(path) => Some(
                storage::disk("public")?
                    .url(path)
                    .await?
            ),
            None => None,
        };

        comments.push(CommentResource {
            id: comment.id,
            post_id: comment.post_id,
            user_id: comment.user_id,
            parent_comment_id: comment.parent_comment_id,
            name: user.name.clone(),
            avatar: get_initials(&user.name),
            avatar_photo,
            content: comment.content,
            time: "Recently".to_string(),
        });
    }

    Ok(Json(comments))
}

// POST /posts/{post}/comments
pub async fn store(
    Authenticated(user): Authenticated<User>,
    post: Post,
    Valid(input): Valid<StoreComment>,
) -> laravel::Result<Redirect> {
    let content = input.content.trim();

    if content.is_empty() {
        laravel::abort!(422);
    }

    // Verify that the parent comment belongs to this post.
    if let Some(parent_id) = input.parent_comment_id {
        let parent_comment = Comment::query()
            .filter(Comment::id.eq(parent_id))
            .filter(Comment::post_id.eq(post.id))
            .get()
            .await?
            .into_iter()
            .next();

        if parent_comment.is_none() {
            laravel::abort!(404);
        }
    }

    create!(Comment {
        post_id: post.id,
        user_id: user.id,
        parent_comment_id: input.parent_comment_id,
        content,
    })
    .await?;

    tracing::info!(
        user_id = user.id,
        post_id = post.id,
        parent_comment_id = ?input.parent_comment_id,
        "Comment or reply created successfully"
    );

    Ok(Redirect::back())
}
