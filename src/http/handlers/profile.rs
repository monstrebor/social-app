use laravel::inertia::{self, Page, props};
use laravel::model::update;
use laravel::prelude::*;

use crate::models::User;

// Display the authenticated user's profile
pub async fn show(Authenticated(user): Authenticated<User>) -> Page {
    inertia::render("Profile/Show", props! {
        "user" => &user,
    })
}

// Display the edit profile form
pub async fn edit(Authenticated(user): Authenticated<User>) -> Page {
    inertia::render("Profile/Edit", props! {
        "user" => &user,
    })
}

// Validate profile update input
#[laravel::input(fills = User)]
#[validate(authenticated)]
pub struct UpdateProfile {
    #[validate(required, max_length(255))]
    pub name: String,
}

// Save profile changes
pub async fn update(
    Authenticated(mut user): Authenticated<User>,
    Valid(input): Valid<UpdateProfile>,
) -> laravel::Result<Redirect> {
    update!(user {
        ..input
    }).await?;

    Ok(Redirect::to("/profile"))
}
