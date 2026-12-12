use laravel::inertia::{self, Page, props};
use laravel::prelude::*;
use laravel::storage;
use serde::Serialize;

use crate::models::{Post, PostMedia, User};

#[derive(Serialize)]
struct FeedPost {
    id: u64,
    name: String,
    username: String,
    avatar: String,

    #[serde(rename = "avatarPhoto")]
    avatar_photo: Option<String>,

    #[serde(rename = "imageUrls")]
    image_urls: Vec<String>,

    time: String,
    content: String,
    likes: u64,
    comments: u64,
    liked: bool,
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

pub async fn home(
    Authenticated(user): Authenticated<User>,
) -> laravel::Result<Page> {
    tracing::info!(
        user_id = user.id,
        "Loading authenticated user's home page"
    );

    let database_posts = Post::query()
        .order_by(Post::created_at.desc())
        .limit(20)
        .get()
        .await?;

    let mut feed_posts = Vec::new();

    for post in database_posts {
        let author = User::find(post.user_id).await?;

        if let Some(author) = author {
            // Retrieve ALL images belonging to this post.
            let media_records = PostMedia::query()
                .filter(PostMedia::post_id.eq(post.id))
                .get()
                .await?;

            let mut image_urls = Vec::new();

            for media in media_records {
                let url = storage::disk("public")?
                    .url(&media.file_path)
                    .await?;

                tracing::info!(
                    post_id = post.id,
                    file_path = %media.file_path,
                    image_url = %url,
                    "Generated post image URL"
                );

                image_urls.push(url);
            }

            let username = author
                .email
                .split('@')
                .next()
                .unwrap_or("user")
                .to_string();

            feed_posts.push(FeedPost {
                id: post.id,
                name: author.name.clone(),
                username,
                avatar: get_initials(&author.name),
                avatar_photo: author.profile_photo.clone(),
                image_urls,
                time: "Recently".to_string(),
                content: post.content.unwrap_or_default(),
                likes: 0,
                comments: 0,
                liked: false,
            });
        }
    }

    tracing::info!(
        post_count = feed_posts.len(),
        "Loaded posts for home feed"
    );

    Ok(inertia::render("Social/Home", props! {
        "user" => &user,
        "posts" => &feed_posts,
    }))
}