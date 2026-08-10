<!-- markdownlint-disable-file MD013 -->

# use this cmds to import/export database

To import

```sh
bunx wrangler d1 execute example-db --remote --file=users_export.sql
```

To export only D1 table schema:

```sh
bunx wrangler d1 export <database_name> --remote --table=<table_name> --output=./schema.sql --no-data
```

To export only D1 database data:

```sh
bunx wrangler d1 export <database_name> --remote --output=./data.sql --no-schema
```

- use --local for local db

To generate migration

```sh
bunx drizzle-kit generate
```

If you setuped drizzle config correctly with d1
To migrate remote db

```sh
bunx drizzle-kit migrate
```

- all the migration will generate in the /drizzle folder
- if setuped correctly all the migration will be applied from the that folder
