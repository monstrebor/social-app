use laravel::inertia::{self, Page, props};
use laravel::prelude::*;

use crate::models::User;

pub async fn home(Authenticated(user): Authenticated<User>) -> Page {
    tracing::info!(
        user_id = user.id,
        "Loading authenticated user's home page"
    );

    inertia::render("Social/Home", props! {
        "user" => &user,
    })
}
