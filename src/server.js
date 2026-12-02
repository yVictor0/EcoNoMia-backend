const app = require("./app")

const porta = process.env.PORT;



app.listen(porta, () => {
    console.log(`SERVER LIGADO, ENTRE EM >> http://localhost:${porta} <<`);
});