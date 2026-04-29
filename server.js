let lastMsg = "";

app.post("/api/send", (req, res) => {
  lastMsg = req.body.device + ": " + req.body.msg;
  res.send("ok");
});

app.get("/api/get", (req, res) => {
  res.send(lastMsg);
});
