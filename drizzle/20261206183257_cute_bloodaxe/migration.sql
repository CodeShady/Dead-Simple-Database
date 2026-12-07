CREATE TABLE "records" (
	"database" varchar(64),
	"key" varchar(32),
	"value" bytea NOT NULL,
	"content-type" text NOT NULL,
	"createdAt" timestamp DEFAULT now() NOT NULL,
	"updatedAt" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "records_pkey" PRIMARY KEY("database","key"),
	CONSTRAINT "records_database_key_unique" UNIQUE("database","key")
);
