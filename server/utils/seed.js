const { prisma } = require("./prisma");

// Character names
// Wally, Odlaw, Wizard Whitebeard, Wenda

async function createMaps() {
  const images = {
    Wally: "/assets/characters/Wally.png",
    Odlaw: "/assets/characters/Odlaw.png",
    Wenda: "/assets/characters/wenda.png",
    Wizard: "/assets/characters/wizard whitebeard.png",
  };

  const maps = [
    {
      name: "Candy Factory",
      uri: "/assets/maps/candy-factory.jpg",
      dimensions: { x: 2560, y: 1791 },
      targets: [
        { name: "Wally", x: 1265, y: 385, image: images.Wally },
        { name: "Odlaw", x: 590, y: 1240, image: images.Odlaw },
      ],
    },
    {
      //id is 3
      name: "Space Station",
      uri: "/assets/maps/space-station.jpg",
      dimensions: { x: 2560, y: 1685 },
      targets: [
        { name: "Wally", x: 1035, y: 1070, image: images.Wally },
        { name: "Wizard Whitebeard", x: 2000, y: 985, image: images.Wizard },
        { name: "Odlaw", x: 185, y: 1175, image: images.Odlaw },
        { name: "Wenda", x: 760, y: 880, image: images.Wenda },
      ],
    },
    {
      //id is 2
      name: "Ski Resort",
      uri: "/assets/maps/skiing.jpg",
      dimensions: { x: 2560, y: 1623 },
      targets: [
        { name: "Wally", x: 2190, y: 1200, image: images.Wally },
        { name: "Wizard Whitebeard", x: 175, y: 1240, image: images.Wizard },
        { name: "Odlaw", x: 813, y: 1235, image: images.Odlaw },
        { name: "Wenda", x: 1250, y: 690, image: images.Wenda },
      ],
    },
  ];

  maps.forEach(async (map) => {
    const result = await prisma.maps.create({
      data: {
        name: map.name,
        uri: map.uri,
        dimensions: { x: map.dimensions.x, y: map.dimensions.y },
        targets: {
          createMany: {
            data: map.targets,
          },
        },
      },
    });
    console.log(result);
  });
}

async function viewMaps() {
  const result = await prisma.maps.findMany({
    include: {
      targets: true,
    },
  });
  console.log(result);
  console.log(result[2]["targets"]);
}

async function updateMaps() {
  const skiResort = await prisma.maps.update({
    where: {
      id: 2,
    },
    data: {
      uri: "/assets/maps/skiing.jpg",
    },
  });

  const spaceStation = await prisma.maps.update({
    where: {
      id: 3,
    },
    data: {
      uri: "/assets/maps/space-station.jpg",
    },
  });
  console.log(skiResort);
  console.log(spaceStation);
}

updateMaps();
//viewMaps();
//createMaps();
