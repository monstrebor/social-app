use laravel::http::middleware::PreventRequestForgery;
use laravel::prelude::*;

use crate::http::handlers::{posts, auth, social, welcome, profile};

pub fn routes(route: &mut Router) {
    // Public landing page
    route.get("/", welcome::show);

    // Authentication routes
    route.get("/register", auth::show_register);
    route.post("/register", auth::register);

    route.get("/login", auth::show_login);
    route.post("/login", auth::login);

    // Logged-in user's home page
    route.get("/home", social::home);

    // Logged-out user's account
    route.post("/logout", auth::logout);

    // User Profile routes
    route.get("/profile", profile::show);
    route.get("/profile/edit", profile::edit);
    route.put("/profile", profile::update);

    // Posts
    route.get("/posts", posts::index);
    route.post("/posts", posts::store);

    // Fallback must come after application routes
    route
        .fallback(async || laravel::abort(404))
        .without_middleware::<PreventRequestForgery>();
}
