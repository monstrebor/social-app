use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .alter("comments", |table| {
            table
                .foreign_id("parent_comment_id")
                .nullable()
                .references("comments")
                .null_on_delete();

            table.index(["parent_comment_id"]);
        })
        .await
}
