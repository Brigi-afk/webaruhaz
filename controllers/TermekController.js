const TermekModel = require("../models/TermekModel");

exports.getAllTermek = (req, res) => {
TermekModel.getAll((err, results) => {
if (err) return res.status(500).json({ error: err });
res.json(results);
});
};

exports.getTermekById = (req, res) => {
TermekModel.getById(req.params.id, (err, results) => {
if (err) return res.status(500).json({ error: err });
res.json(results[0]);
});
};

exports.createTermek = (req, res) => {
TermekModel.create(req.body, (err, result) => {
if (err) return res.status(500).json({ error: err });

res.json({
message: "Termék létrehozva",
id: result.insertId
});
});
};

exports.updateTermek = (req, res) => {
TermekModel.update(req.params.id, req.body, (err) => {
if (err) return res.status(500).json({ error: err });

res.json({ message: "Termék frissítve" });
});
};

exports.deleteTermek = (req, res) => {
TermekModel.delete(req.params.id, (err) => {
if (err) return res.status(500).json({ error: err });

res.json({ message: "Termék törölve" });
});
};