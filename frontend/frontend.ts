import * as express from "express";
import * as path from "path";

const app = express();
app.set("views", path.join(__dirname, "/"));
app.set("view engine", "jade");

const port: number = 3000;
const backendUrl = "http://backend:3001";

app.get("/", async (req, res) => {
  let data = "";
  try {
    const cat_data = await fetch(`${backendUrl}/cat_get`);
    data = await cat_data.text();
  } catch (e) {
    data = "";
  }

  res.render("index.jade", {
    title: "KITTY Frontend",
    cat_url: data,
  });
});

app.listen(port, () => {
  console.log(`Frontend app listening on port ${port}`);
});
