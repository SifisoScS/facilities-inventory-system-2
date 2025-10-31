CREATE TABLE `assets` (
	`id` int AUTO_INCREMENT NOT NULL,
	`assetId` varchar(50) NOT NULL,
	`assetType` varchar(100) NOT NULL,
	`description` text,
	`serialNumber` varchar(100),
	`barcode` varchar(100),
	`building` varchar(100),
	`floor` varchar(50),
	`room` varchar(100),
	`assignedTo` varchar(100),
	`purchaseDate` timestamp,
	`condition` enum('excellent','good','fair','poor','damaged') DEFAULT 'good',
	`warrantyExpiry` timestamp,
	`inspectionDue` timestamp,
	`status` enum('active','inactive','maintenance','retired') DEFAULT 'active',
	`notes` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `assets_id` PRIMARY KEY(`id`),
	CONSTRAINT `assets_assetId_unique` UNIQUE(`assetId`)
);
--> statement-breakpoint
CREATE TABLE `materials` (
	`id` int AUTO_INCREMENT NOT NULL,
	`itemId` varchar(50) NOT NULL,
	`itemName` varchar(200) NOT NULL,
	`category` varchar(100) NOT NULL,
	`description` text,
	`quantityInStock` int DEFAULT 0,
	`reorderLevel` int DEFAULT 10,
	`quantityOnOrder` int DEFAULT 0,
	`pricePerUnit` decimal(10,2),
	`unit` varchar(50),
	`lowStockAlert` boolean DEFAULT false,
	`lastUpdated` timestamp DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `materials_id` PRIMARY KEY(`id`),
	CONSTRAINT `materials_itemId_unique` UNIQUE(`itemId`)
);
--> statement-breakpoint
CREATE TABLE `signInOutRegister` (
	`id` int AUTO_INCREMENT NOT NULL,
	`materialId` int NOT NULL,
	`borrowerName` varchar(100) NOT NULL,
	`borrowerId` int,
	`woReqNo` varchar(100),
	`projectType` varchar(100),
	`destinationDepartment` varchar(100),
	`quantityBorrowed` int DEFAULT 1,
	`dateTimeOut` timestamp NOT NULL DEFAULT (now()),
	`expectedReturnDate` timestamp,
	`dateTimeReturned` timestamp,
	`quantityReturned` int,
	`status` enum('borrowed','returned','overdue','lost') DEFAULT 'borrowed',
	`notes` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `signInOutRegister_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `users` MODIFY COLUMN `role` enum('user','admin','manager','assistant') NOT NULL DEFAULT 'user';