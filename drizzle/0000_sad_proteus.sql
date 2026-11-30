CREATE TABLE `adult_users` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text NOT NULL,
	`email` text NOT NULL,
	`created_at` text DEFAULT (CURRENT_TIMESTAMP) NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `adult_users_email_unique` ON `adult_users` (`email`);--> statement-breakpoint
CREATE TABLE `child_profiles` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`display_name` text NOT NULL,
	`age` integer NOT NULL,
	`birth_month` integer NOT NULL,
	`avatar_key` text NOT NULL,
	`created_at` text DEFAULT (CURRENT_TIMESTAMP) NOT NULL
);
--> statement-breakpoint
CREATE TABLE `adult_child_profiles` (
	`adult_user_id` integer NOT NULL,
	`child_profile_id` integer NOT NULL,
	`relationship_label` text,
	`created_at` text DEFAULT (CURRENT_TIMESTAMP) NOT NULL,
	PRIMARY KEY(`adult_user_id`, `child_profile_id`),
	FOREIGN KEY (`adult_user_id`) REFERENCES `adult_users`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`child_profile_id`) REFERENCES `child_profiles`(`id`) ON UPDATE no action ON DELETE cascade
);
