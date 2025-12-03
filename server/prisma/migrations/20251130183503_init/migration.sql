-- CreateTable
CREATE TABLE "Maps" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "uri" TEXT NOT NULL,
    "dimensions" JSONB NOT NULL,

    CONSTRAINT "Maps_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Targets" (
    "id" INTEGER NOT NULL,
    "name" TEXT NOT NULL,
    "mapId" INTEGER NOT NULL,
    "x" INTEGER NOT NULL,
    "y" INTEGER NOT NULL,

    CONSTRAINT "Targets_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Highscores" (
    "id" INTEGER NOT NULL,
    "username" TEXT NOT NULL,
    "time" INTEGER NOT NULL,
    "mapId" INTEGER NOT NULL,

    CONSTRAINT "Highscores_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Targets" ADD CONSTRAINT "Targets_mapId_fkey" FOREIGN KEY ("mapId") REFERENCES "Maps"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Highscores" ADD CONSTRAINT "Highscores_mapId_fkey" FOREIGN KEY ("mapId") REFERENCES "Maps"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
