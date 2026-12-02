CREATE TABLE "mensajes" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "mensajes_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"nombre" text NOT NULL,
	"email" text NOT NULL,
	"telefono" text,
	"servicio" text,
	"mensaje" text NOT NULL,
	"ip_hash" text,
	"leido" boolean DEFAULT false NOT NULL,
	"correo_enviado" boolean DEFAULT false NOT NULL,
	"creado_en" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "publicaciones" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "publicaciones_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"slug" text NOT NULL,
	"titulo" text NOT NULL,
	"resumen" text NOT NULL,
	"cuerpo" text NOT NULL,
	"documento_url" text,
	"publicado" boolean DEFAULT true NOT NULL,
	"fecha" timestamp with time zone DEFAULT now() NOT NULL,
	"actualizado_en" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "publicaciones_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE INDEX "mensajes_creado_en_index" ON "mensajes" USING btree ("creado_en");--> statement-breakpoint
CREATE INDEX "mensajes_ip_hash_creado_en_index" ON "mensajes" USING btree ("ip_hash","creado_en");--> statement-breakpoint
CREATE INDEX "publicaciones_publicado_fecha_index" ON "publicaciones" USING btree ("publicado","fecha");