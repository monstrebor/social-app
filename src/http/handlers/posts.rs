
use laravel::http::UploadedFile;
use laravel::inertia::{self, Page, props};
use laravel::model::create;
use laravel::prelude::*;

use crate::models::{Post, PostMedia, User};

pub async fn index(
    Authenticated(user): Authenticated<User>,
) -> Page {
    inertia::render("Social/Home", props! {
        "user" => &user,
        "posts" => Vec::<Post>::new(),
    })
}

#[laravel::input]
#[validate(authenticated)]
pub struct CreatePost {
    #[validate(max_length(5000))]
    pub content: String,

    #[serde(default)]
    pub photos: Vec<UploadedFile>,
}

pub async fn store(
    Authenticated(user): Authenticated<User>,
    Valid(input): Valid<CreatePost>,
) -> laravel::Result<Redirect> {
    tracing::info!(
        user_id = user.id,
        content_length = input.content.len(),
        received_photos = input.photos.len(),
        "POST UPLOAD: Request received"
    );

    // Validate the post.
    if input.content.trim().is_empty() && input.photos.is_empty() {
        tracing::warn!(
            user_id = user.id,
            "POST UPLOAD: Empty post rejected"
        );

        return Err(laravel::abort(422));
    }

    // Maximum of 10 images per post.
    if input.photos.len() > 10 {
        tracing::warn!(
            user_id = user.id,
            received_photos = input.photos.len(),
            "POST UPLOAD: Too many images"
        );

        return Err(laravel::abort(422));
    }

    // Step 1: Create the post record.
    let post = match create!(Post {
        user_id: user.id,
        content: Some(input.content),
    }).await {
        Ok(post) => {
            tracing::info!(
                post_id = post.id,
                "POST UPLOAD: Post record created"
            );

            post
        }
        Err(error) => {
            tracing::error!(
                user_id = user.id,
                error = %error,
                "POST UPLOAD ERROR: Post creation failed"
            );

            return Err(error);
        }
    };

    // Step 2: Save every uploaded image.
    let mut saved_count = 0usize;

    for (index, photo) in input.photos.into_iter().enumerate() {
        let image_number = index + 1;

        let original_name = photo.client_name().to_string();
        let mime_type = photo
            .content_type()
            .unwrap_or("application/octet-stream")
            .to_string();

        let file_size = photo.size() as i64;

        tracing::info!(
            post_id = post.id,
            image_number,
            original_name = %original_name,
            mime_type = %mime_type,
            file_size,
            "POST UPLOAD: Processing image"
        );

        // Reject files larger than 10 MB.
        if file_size > 10 * 1024 * 1024 {
            tracing::warn!(
                post_id = post.id,
                image_number,
                file_size,
                "POST UPLOAD: Image exceeds 10 MB"
            );

            return Err(laravel::abort(422));
        }

        // Only accept image files.
        if !mime_type.starts_with("image/") {
            tracing::warn!(
                post_id = post.id,
                image_number,
                mime_type = %mime_type,
                "POST UPLOAD: Invalid image type"
            );

            return Err(laravel::abort(422));
        }

        // Save the physical file.
        let file_path = match photo.store("posts").disk("public").await {
            Ok(path) => {
                tracing::info!(
                    post_id = post.id,
                    image_number,
                    file_path = %path,
                    "POST UPLOAD: Physical file saved"
                );

                path
            }
            Err(error) => {
                tracing::error!(
                    post_id = post.id,
                    image_number,
                    error = %error,
                    "POST UPLOAD ERROR: Physical file save failed"
                );

                return Err(error);
            }
        };

        // Insert the image record into post_media.
        match create!(PostMedia {
            post_id: post.id,
            file_path: file_path.clone(),
            original_name: original_name.clone(),
            mime_type: mime_type.clone(),
            media_type: "image".to_string(),
            file_size,
        }).await {
            Ok(_) => {
                saved_count += 1;

                tracing::info!(
                    post_id = post.id,
                    image_number,
                    file_path = %file_path,
                    "POST UPLOAD: Database record inserted"
                );
            }
            Err(error) => {
                tracing::error!(
                    post_id = post.id,
                    image_number,
                    file_path = %file_path,
                    error = %error,
                    "POST UPLOAD ERROR: Database insert failed"
                );

                return Err(error);
            }
        }
    }

    tracing::info!(
        post_id = post.id,
        saved_images = saved_count,
        "POST UPLOAD: Completed successfully"
    );

    Ok(Redirect::to("/home"))
}
