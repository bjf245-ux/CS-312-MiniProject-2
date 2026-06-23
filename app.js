const express = require("express");
const axios = require("axios");

const app = express();
const port = 3000;

app.set("view engine", "ejs");

app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.render("index", {
    cocktails: null,
    error: null,
    searchTerm: ""
  });
});

app.post("/search", async (req, res) => {
  const searchTerm = (req.body.searchTerm || "").trim();

  if (!searchTerm) {
    return res.redirect("/");
  }

  try {
    const response = await axios.get(
      "https://www.thecocktaildb.com/api/json/v1/1/search.php?s=" + searchTerm
    );

    const cocktails = response.data.drinks;

    if (!Array.isArray(cocktails)) {
      return res.render("index", {
        cocktails: null,
        error: "No cocktails found. Try another name.",
        searchTerm: searchTerm
      });
    }

    res.render("index", {
      cocktails: cocktails,
      error: null,
      searchTerm: searchTerm
    });
  } catch (error) {
    res.render("index", {
      cocktails: null,
      error: "Something went wrong. Try again.",
      searchTerm: searchTerm
    });
  }
});

app.listen(port, () => {
  console.log("Server running at http://localhost:3000");
});