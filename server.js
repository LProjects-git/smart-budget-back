const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();
const app = require('./src/app');
const cors = require('cors');
module.exports = app;
app.use(cors());

const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.DBMONGO)
    .then(() => console.log("✅ Connecté à MongoDB"))
    .catch((error) => console.error("❌ Erreur MongoDB:", error));

const authRoutes = require('./src/routes/authRoutes');
app.use('/auth', authRoutes);

const transactionRoutes = require('./src/routes/transactionRoutes');
app.use('/api/transactions', transactionRoutes);

const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');
const swaggerDocument = YAML.load('./src/config/openapi.yaml');
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.listen(PORT, () => {
    console.log(`Serveur lancé sur : http://localhost:${PORT}`);
    console.log(`Doc API : http://localhost:${PORT}/api-docs`);
});