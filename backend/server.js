const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/order", (req, res) => {

    const product = req.body.product;
    const price = req.body.price;
    const qty = req.body.qty;

    const subtotal = price * qty;

    res.json({
        product,
        qty,
        subtotal
    });

});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});