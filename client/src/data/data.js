const data = {
  gameData: [
    {
      id: 1,
      name: "Candy Factory",
      uri: "/src/assets/candy-factory.jpg",
      dimensions: { x: 2560, y: 1791 },
      targets: [
        { name: "Wally", position: { x: 1265, y: 385 }, isFound: false },
      ],
    },
    {
      id: 2,
      name: "Space Station",
      uri: "/src/assets/space-station.jpg",
      dimensions: { x: 2560, y: 1685 },
      targets: [{ name: "Wally", position: { x: 37, y: 12 }, isFound: false }],
    },
    {
      id: 3,
      name: "Ski Resort",
      uri: "/src/assets/skiing.jpg",
      dimensions: { x: 2560, y: 1623 },
      targets: [{ name: "Wally", position: { x: 37, y: 12 }, isFound: false }],
    },
  ],
  highscores: [
    {
      id: 0,
      name: "Candy Factory",
      scores: [
        { name: "Mohamed", time: 1500 },
        { name: "Also Mohamed Apparently", time: 1750 },
      ],
    },
    {
      id: 1,
      name: "Ski Resort",
      scores: [
        { name: "Definitely not Mohamed", time: 1500 },
        { name: "Demahom", time: 1750 },
      ],
    },
    {
      id: 2,
      name: "Space Station",
      scores: [
        { name: "Mohamed the first", time: 1500 },
        { name: "Mohamed the second", time: 1750 },
      ],
    },
  ],
};

export default data;
