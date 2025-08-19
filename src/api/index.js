const { Medusa } = require("medusa-extender");
const express = require("express");

const app = express();

// Start Medusa inside Express
async function start() {
  const medusa = await new Medusa(app).load();
  return app;
}

module.exports = async (req, res) => {
  const app = await start();
  app(req, res); // delegate requests to Express/Medusa
};