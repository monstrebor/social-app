use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("post_media", |table| {
            table.id();

            table
                .foreign_id("post_id")
                .constrained()
                .cascade_on_delete();

            table.string("file_path");
            table.string("original_name");
            table.string("mime_type");
            table.string("media_type");
            table.big_integer("file_size");

            table.timestamps();

            table.index(["post_id"]);
        })
        .await
}
