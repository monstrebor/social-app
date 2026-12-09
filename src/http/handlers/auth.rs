use laravel::auth::Auth;
use laravel::hash::Password;
use laravel::inertia::{self, Inertia, Page, props};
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
pub async fn register(auth: Auth<User>, Valid(form): Valid<SignUp>) -> laravel::Result<Redirect> {
    let user = create!(User {
        name: &form.name,
        email: &form.email,
        password: &form.password,
    })
    .await?;

    // Automatically log in the newly registered user
    auth.login(&user).await?;

    inertia::flash("toast", "Registration successful! Welcome to Social-App.")?;

    Ok(Redirect::to("/"))
}

// LOGIN FORM
#[laravel::input]
#[validate(anyone)]
pub struct Login {
    #[transform(lowercase)]
    #[validate(required, email)]
    email: String,

    #[validate(required)]
    password: Password,

    #[serde(default)]
    remember: bool,
}

// DISPLAY LOGIN PAGE
#[laravel::auth::page(login)]
pub async fn show_login() -> Page {
    inertia::render("Auth/Login", props! {})
}

// PROCESS LOGIN
pub async fn login(auth: Auth<User>, form: Valid<Login>) -> laravel::Result<Redirect> {
    auth.attempt(&form.email, &form.password)
        .remember(form.remember)
        .await?;

    inertia::flash("toast", "Login successful! Welcome back.")?;

    Ok(Redirect::to("/home"))
}

// PROCESS LOGOUT
pub async fn logout(
    auth: Auth<User>,
    inertia: Inertia,
) -> laravel::Result<Redirect> {
    auth.logout().await?;

    inertia.clear_history();

    inertia::flash("toast", "You have successfully logged out.")?;

    Ok(Redirect::to("/"))
}
