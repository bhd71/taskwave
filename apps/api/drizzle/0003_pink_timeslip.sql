CREATE TABLE `tasks` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` text NOT NULL,
	`description` text NOT NULL,
	`status` enum('To Do','In Progress','Done') NOT NULL DEFAULT 'To Do',
	`priority` enum('Low','Medium','High') NOT NULL DEFAULT 'Medium',
	`user_id` int DEFAULT NULL,
	`board_id` int NOT NULL,
	CONSTRAINT `tasks_id` PRIMARY KEY(`id`)
);
