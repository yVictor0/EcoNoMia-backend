const app = require("./app")
const pool  = require("./src/database/db")

const porta = process.env.PORT || 3000;

app.listen(porta, () => {
    console.log(`SERVER LIGADO, ENTRE EM >> http://localhost:${porta} <<`);
});