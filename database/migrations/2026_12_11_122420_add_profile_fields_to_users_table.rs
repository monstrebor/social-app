use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .alter("users", |table| {
            table.string("profile_photo").nullable();
            table.string("cover_photo").nullable();
            table.text("bio").nullable();
        })
        .await
}