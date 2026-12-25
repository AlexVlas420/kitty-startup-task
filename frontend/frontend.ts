import express from "express";
import * as path from "path";
import fs from "fs";

const app = express();
app.set("views", path.join(__dirname, "/"));
app.set("view engine", "jade");

const socketPath = "/tmp/frontend.sock";
const backendUrl = "http://backend:3000";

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

if (fs.existsSync(socketPath)) {
  fs.unlinkSync(socketPath);
}

app.listen(socketPath, () => {
  fs.chmodSync(socketPath, 0o777);
  console.log(`Frontend app listening on socket ${socketPath}`);
});
