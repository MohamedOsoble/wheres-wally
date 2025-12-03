-- AlterTable
CREATE SEQUENCE targets_id_seq;
ALTER TABLE "Targets" ALTER COLUMN "id" SET DEFAULT nextval('targets_id_seq');
ALTER SEQUENCE targets_id_seq OWNED BY "Targets"."id";
