CREATE TABLE `pickup_orders` (
	`reference` text PRIMARY KEY NOT NULL,
	`created` integer NOT NULL,
	`buyer` text NOT NULL,
	`phone` text NOT NULL,
	`items` text NOT NULL,
	`total_rm` integer NOT NULL,
	`status` text NOT NULL
);
