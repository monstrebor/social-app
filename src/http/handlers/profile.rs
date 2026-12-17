use laravel::http::UploadedFile;
use laravel::inertia::{self, Page, props};
use laravel::model::update;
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

// Display the authenticated user's profile
pub async fn show(
    Authenticated(user): Authenticated<User>,
) -> laravel::Result<Page> {
    tracing::info!(
        user_id = user.id,
        "Loading user profile and posts"
    );

    // Retrieve only posts created by the authenticated user.
    let database_posts = Post::query()
        .filter(Post::user_id.eq(user.id))
        .order_by(Post::created_at.desc())
        .get()
        .await?;

    // DEBUG: Check how many posts were retrieved.
    tracing::info!(
        profile_user_id = user.id,
        retrieved_posts = database_posts.len(),
        "PROFILE DEBUG: Posts retrieved from database"
    );

    for post in &database_posts {
        tracing::info!(
            post_id = post.id,
            post_user_id = post.user_id,
            "PROFILE DEBUG: Retrieved post"
        );
    }

    let mut profile_posts = Vec::new();

    for post in database_posts {
        let media_records = PostMedia::query()
            .filter(PostMedia::post_id.eq(post.id))
            .get()
            .await?;

        let mut image_urls = Vec::new();

        for media in media_records {
            let url = storage::disk("public")?
                .url(&media.file_path)
                .await?;

            image_urls.push(url);
        }

        let username = user
            .email
            .split('@')
            .next()
            .unwrap_or("user")
            .to_string();

        profile_posts.push(FeedPost {
            id: post.id,
            name: user.name.clone(),
            username,
            avatar: get_initials(&user.name),
            avatar_photo: user.profile_photo.clone(),
            image_urls,
            time: "Recently".to_string(),
            content: post.content.unwrap_or_default(),
            likes: 0,
            comments: 0,
            liked: false,
        });
    }

    tracing::info!(
        user_id = user.id,
        post_count = profile_posts.len(),
        "User profile posts loaded"
    );

    // DEBUG: Check the final data sent to React.
    tracing::info!(
        posts_sent_to_frontend = profile_posts.len(),
        "PROFILE DEBUG: Sending posts through Inertia"
    );

    Ok(inertia::render("Profile/Show", props! {
        "user" => &user,
        "posts" => &profile_posts,
    }))
}

// Display the edit profile form
pub async fn edit(Authenticated(user): Authenticated<User>) -> Page {
    tracing::debug!(
        user_id = user.id,
        "Displaying edit profile page"
    );

    inertia::render("Profile/Edit", props! {
        "user" => &user,
    })
}

// Validate profile update input
#[laravel::input]
#[validate(authenticated)]
pub struct UpdateProfile {
    #[validate(required, max_length(255))]
    pub name: String,

    #[validate(max_length(5000))]
    pub bio: Option<String>,

    #[validate(image, max_kilobytes(5120))]
    pub profile_photo: Option<UploadedFile>,

    #[validate(image, max_kilobytes(5120))]
    pub cover_photo: Option<UploadedFile>,
}

// Save profile changes
pub async fn update(
    Authenticated(mut user): Authenticated<User>,
    Valid(input): Valid<UpdateProfile>,
) -> laravel::Result<Redirect> {

    tracing::info!(
        user_id = user.id,
        has_profile_photo = input.profile_photo.is_some(),
        has_cover_photo = input.cover_photo.is_some(),
        bio_length = input.bio.as_ref().map(|bio| bio.len()).unwrap_or(0),
        "Profile update request reached handler"
    );
eprintln!("========== PROFILE UPDATE ==========");
eprintln!("User ID: {}", user.id);
eprintln!("Name: {}", input.name);
eprintln!("Bio: {:?}", input.bio);
eprintln!("Profile photo received: {}", input.profile_photo.is_some());
eprintln!("Cover photo received: {}", input.cover_photo.is_some());
eprintln!("=====================================");
    // Save profile picture if a new one was uploaded.
    let profile_photo = match input.profile_photo {
        Some(file) => {
            tracing::info!(
                user_id = user.id,
                "Starting profile photo upload"
            );

            match file
                .store(format!("users/{}/profile", user.id))
                .disk("public")
                .await
            {
                Ok(path) => {
                    tracing::info!(
                        user_id = user.id,
                        path = %path,
                        "Profile photo uploaded successfully"
                    );

                    Some(path)
                }
                Err(error) => {
                    tracing::error!(
                        user_id = user.id,
                        error = ?error,
                        "Profile photo upload failed"
                    );

                    return Err(error);
                }
            }
        }
        None => {
            tracing::debug!(
                user_id = user.id,
                "No new profile photo selected; keeping existing photo"
            );

            user.profile_photo.clone()
        }
    };

    // Save cover photo if a new one was uploaded.
    let cover_photo = match input.cover_photo {
        Some(file) => {
            tracing::info!(
                user_id = user.id,
                "Starting cover photo upload"
            );

            match file
                .store(format!("users/{}/cover", user.id))
                .disk("public")
                .await
            {
                Ok(path) => {
                    tracing::info!(
                        user_id = user.id,
                        path = %path,
                        "Cover photo uploaded successfully"
                    );

                    Some(path)
                }
                Err(error) => {
                    tracing::error!(
                        user_id = user.id,
                        error = ?error,
                        "Cover photo upload failed"
                    );

                    return Err(error);
                }
            }
        }
        None => {
            tracing::debug!(
                user_id = user.id,
                "No new cover photo selected; keeping existing photo"
            );

            user.cover_photo.clone()
        }
    };

    tracing::info!(
        user_id = user.id,
        "Starting database profile update"
    );

    // Update database fields.
    match update!(user {
        name: &input.name,
        bio: &input.bio,
        profile_photo: &profile_photo,
        cover_photo: &cover_photo,
    })
    .await
    {
        Ok(_) => {
            tracing::info!(
                user_id = user.id,
                "Profile database update successful"
            );
        }
        Err(error) => {
            tracing::error!(
                user_id = user.id,
                error = ?error,
                "Profile database update failed"
            );

            return Err(error);
        }
    }

    tracing::info!(
        user_id = user.id,
        "Profile update completed successfully"
    );

    Ok(Redirect::to("/profile"))
}
