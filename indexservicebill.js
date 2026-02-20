let currentBill = {
  billId: null,
  date: null,
  items: [],
  subtotal: 0,
  gst: 0,
  grandTotal: 0
};

function generateBill(items) {
  let subtotal = 0;

  items.forEach(i => {
    subtotal += i.price * i.qty;
  });

  const gst = subtotal * 0.05;
  const total = subtotal + gst;

  currentBill = {
    billId: currentBill.billId || `BITE-${Date.now()}`,
    date: new Date().toLocaleString(),
    items,
    subtotal: subtotal.toFixed(2),
    gst: gst.toFixed(2),
    grandTotal: total.toFixed(2)
  };

  return currentBill;
}

function finalizeBill() {
  const finalized = { ...currentBill };
  currentBill = {
    billId: null,
    date: null,
    items: [],
    subtotal: 0,
    gst: 0,
    grandTotal: 0
  };
  return finalized;
}

module.exports = { generateBill, finalizeBill };