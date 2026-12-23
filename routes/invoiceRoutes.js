const express = require("express");
const router = express.Router();
const c = require("../controllers/invoiceController");

router.post("/", c.createInvoice);
router.get("/", c.getInvoices);
router.get("/:id", c.getInvoice);
router.put("/:id", c.updateInvoice);
router.delete("/:id", c.deleteInvoice);

module.exports = router;