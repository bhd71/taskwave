CREATE TABLE `boards` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` text NOT NULL,
	CONSTRAINT `boards_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `users` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` text NOT NULL,
	CONSTRAINT `users_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `users_to_boards` (
	`user_id` int NOT NULL,
	`board_id` int NOT NULL,
	CONSTRAINT `users_to_boards_user_id_board_id_pk` PRIMARY KEY(`user_id`,`board_id`)
);
--> statement-breakpoint
ALTER TABLE `users_to_boards` ADD CONSTRAINT `users_to_boards_user_id_users_id_fk` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `users_to_boards` ADD CONSTRAINT `users_to_boards_board_id_boards_id_fk` FOREIGN KEY (`board_id`) REFERENCES `boards`(`id`) ON DELETE no action ON UPDATE no action;