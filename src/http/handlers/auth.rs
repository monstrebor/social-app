use laravel::auth::Auth;
use laravel::hash::Password;
use laravel::inertia::{self, Page, props};
use laravel::model::create;
use laravel::prelude::*;

use crate::models::User;

// Registration form validation
#[laravel::input]
#[validate(anyone)]
pub struct SignUp {
    #[validate(required, max_length(255))]
    name: String,

    #[transform(lowercase)]
    #[validate(required, email, unique(User::email))]
    email: String,

    #[validate(required, password, confirmed)]
    password: Password,
}

// Display registration page
pub async fn show_register() -> Page {
    inertia::render("Auth/Register", props! {})
}

// Process registration
pub async fn register(
    auth: Auth<User>,
    Valid(form): Valid<SignUp>,
) -> laravel::Result<Redirect> {
    let user = create!(User {
        name: &form.name,
        email: &form.email,
        password: &form.password,
    })
    .await?;

    // Automatically log in the newly registered user
    auth.login(&user).await?;

    Ok(Redirect::to("/"))
}