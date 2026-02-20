const express = require("express");
const { v4: uuidv4 } = require("uuid");
const billService = require("../services/billService");

const router = express.Router();

/* CREATE / UPDATE BILL */
router.post("/update", (req, res) => {
  const { items } = req.body;

  const bill = billService.generateBill(items);
  res.json(bill);
});

/* FINALIZE BILL */
router.post("/checkout", (req, res) => {
  const bill = billService.finalizeBill();
  res.json(bill);
});

module.exports = router;