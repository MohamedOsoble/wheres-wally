const { prisma } = require("../utils/prisma");

module.exports.getAllHighscores = async (req, res, next) => {
  const result = await prisma.maps.findMany({
    orderBy: {
      id: "asc",
    },
    include: {
      highscores: {
        orderBy: {
          id: "asc",
        },
      },
    },
  });
  console.log(result);
  res.send(result);
};

module.exports.getMapHighscore = async (req, res, next) => {
  const mapId = parseInt(req.params.mapId);
  const result = await prisma.highscores.findMany({
    where: {
      mapId: mapId,
    },
  });
  res.send(result);
};

module.exports.newHighscore = async (req, res, next) => {
  const { name, time, mapId } = req.body;
  const result = await prisma.highscores.create({
    data: {
      username: name,
      time: time,
      mapId: mapId,
    },
  });
  res.send(result);
};
