use laravel::inertia::{self, Page, props};

pub async fn home() -> Page {
    inertia::render("Social/Home", props! {})
}