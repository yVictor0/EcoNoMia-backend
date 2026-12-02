const app = require("./app")

const porta = process.env.PORT;

app.get("/", (req, res) => {
  res.status(200).json({ api: "EcoNoMia" });
});

app.listen(porta, () => {
    console.log(`SERVER LIGADO, ENTRE EM >> http://localhost:${porta} <<`);
});