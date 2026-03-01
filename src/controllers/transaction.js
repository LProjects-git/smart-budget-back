const Transaction = require('../models/transaction.js');
const { analyzeExpense } = require('../config/groq.js');

exports.addExpenseFromText = async (req, res) => {
  try {
    const { text } = req.body;
    if (!text) return res.status(400).json({ error: "Le texte est requis" });

    const data = await analyzeExpense(text); 
    
    const transactionsToSave = data.transactions.map(t => ({
    label: t.label,
    amount: t.amount,
    category: t.category,
    date: t.date || new Date(),
    userId: req.user.userId || req.user._id 
    }));

    const saved = await Transaction.insertMany(transactionsToSave);
    res.status(201).json({ message: "Dépenses enregistrées !", data: saved });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erreur lors de l'analyse ou sauvegarde" });
  }
};

exports.getUserTransactions = async (req, res) => {
  try {
    const userId = req.user.userId || req.user._id;
    const transactions = await Transaction.find({ userId }).sort({ date: -1 });
    
    res.status(200).json(transactions);
  } catch (error) {
    res.status(500).json({ error: "Erreur lors de la récupération" });
  }
};

exports.getStats = async (req, res) => {
  try {
    const userId = req.user.userId || req.user._id;
    const mongoose = require('mongoose');

    const stats = await Transaction.aggregate([
      { $match: { userId: new mongoose.Types.ObjectId(userId) } },
      { 
        $group: { 
          _id: "$category", 
          totalAmount: { $sum: "$amount" },
          count: { $sum: 1 }
        } 
      },
      { $sort: { totalAmount: -1 } }
    ]);

    res.status(200).json(stats);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erreur lors du calcul des stats" });
  }
};

exports.deleteTransaction = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.userId || req.user._id;

    const deleted = await Transaction.findOneAndDelete({ _id: id, userId: userId });

    if (!deleted) return res.status(404).json({ error: "Transaction non trouvée" });
    res.status(200).json({ message: "Transaction supprimée !" });
  } catch (error) {
    res.status(500).json({ error: "Erreur lors de la suppression" });
  }
};