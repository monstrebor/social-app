
use laravel::http::UploadedFile;
use laravel::inertia::{self, Page, props};
use laravel::model::update;
use laravel::prelude::*;

use crate::models::User;

// Display the authenticated user's profile
pub async fn show(Authenticated(user): Authenticated<User>) -> Page {
    tracing::debug!(
        user_id = user.id,
        "Displaying user profile"
    );

    inertia::render("Profile/Show", props! {
        "user" => &user,
    })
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
