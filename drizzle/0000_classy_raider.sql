CREATE TABLE `quotes` (
	`num` text PRIMARY KEY NOT NULL,
	`title` text NOT NULL,
	`content` text NOT NULL,
	`category` text,
	`tags` text,
	`created_at` text DEFAULT (CURRENT_TIMESTAMP) NOT NULL
);
