const { prisma } = require("../utils/prisma");

module.exports.checkTarget = async (req, res, next) => {
  const { targetId, x, y } = req.body;
  const target = await prisma.targets.findFirst({
    where: {
      id: targetId,
    },
  });

  const compareX = target.x - x < 50 && target.x - x > -50;
  const compareY = target.y - y < 65 && target.y - y > -65;
  return res.send(compareX && compareY);
};
