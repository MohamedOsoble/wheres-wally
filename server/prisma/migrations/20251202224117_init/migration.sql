-- AlterTable
CREATE SEQUENCE highscores_id_seq;
ALTER TABLE "Highscores" ALTER COLUMN "id" SET DEFAULT nextval('highscores_id_seq');
ALTER SEQUENCE highscores_id_seq OWNED BY "Highscores"."id";

-- AlterTable
ALTER TABLE "Targets" ALTER COLUMN "image" DROP NOT NULL;
