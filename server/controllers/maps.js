const { prisma } = require("../utils/prisma");

module.exports.allMaps = async function (req, res, next) {
  const result = await prisma.maps.findMany({
    include: {
      targets: {
        select: {
          id: true,
          name: true,
          image: true,
        },
      },
    },
  });
  res.send(result);
};

module.exports.getMap = async function (req, res, next) {
  const mapId = parseInt(req.params.id);
  const result = await prisma.maps.findFirst({
    where: {
      id: mapId,
    },
    include: {
      targets: {
        select: {
          id: true,
          name: true,
          image: true,
        },
      },
    },
  });
  res.send(result);
};
