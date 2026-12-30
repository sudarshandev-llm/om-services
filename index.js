const express = require('express');
const cors = require('cors');
const os = require('os');
const path = require('path');
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// ==================== OWNER DETAILS ====================
const OWNER = {
  name: process.env.SHOP_OWNER_NAME || 'Shop Owner',
  phone: process.env.SHOP_PHONE || '',
  email: process.env.SHOP_EMAIL || 'sudarshan.deve@gmail.com',
  shopName: process.env.SHOP_NAME || 'Om Services',
  whatsappNumber: process.env.WHATSAPP_NUMBER || ''
};

// ==================== DATABASE ====================
let customers = [];
let transactions = [];
let customerIdCounter = 1;
let transactionIdCounter = 1;

function generateInvoiceNumber() {
  return `OM-${Date.now()}-${Math.random().toString(36).substr(2, 4).toUpperCase()}`;
}

// ==================== API ROUTES ====================

// Get all customers
app.get('/api/customers', (req, res) => {
  res.json(customers.sort((a, b) => b.totalPending - a.totalPending));
});

// Add customer
app.post('/api/customers', (req, res) => {
  const { name, phone } = req.body;
  if (!name || !phone) return res.status(400).json({ error: 'Name and phone required' });

  if (customers.find(c => c.phone === phone)) {
    return res.status(400).json({ error: 'Phone already exists' });
  }

  const customer = {
    _id: String(customerIdCounter++),
    name,
    phone,
    totalPending: 0,
    totalSpent: 0,
    transactionCount: 0,
    createdAt: new Date()
  };

  customers.push(customer);
  console.log(`✅ Customer added: ${name}`);
  res.json(customer);
});

// Delete customer
app.delete('/api/customers/:id', (req, res) => {
  customers = customers.filter(c => c._id !== req.params.id);
  res.json({ success: true });
});

// Get all transactions
app.get('/api/transactions', (req, res) => {
  res.json(transactions.sort((a, b) => new Date(b.dateTime) - new Date(a.dateTime)));
});

// Add transaction (invoice)
app.post('/api/transactions', (req, res) => {
  const { customerId, customerName, customerPhone, items, totalAmount, status } = req.body;

  const customer = customers.find(c => c._id === customerId);
  if (!customer) return res.status(400).json({ error: 'Customer not found' });

  const transaction = {
    _id: String(transactionIdCounter++),
    customerId,
    customerName,
    customerPhone,
    items,
    totalAmount,
    status,
    dateTime: new Date(),
    invoiceNumber: generateInvoiceNumber()
  };

  transactions.push(transaction);

  // Update customer
  if (status === 'pending') {
    customer.totalPending += totalAmount;
  } else {
    customer.totalSpent += totalAmount;
  }
  customer.transactionCount += 1;

  console.log(`📋 Invoice created: ${transaction.invoiceNumber} - ₹${totalAmount}`);
  res.json(transaction);
});

// Mark as paid
app.put('/api/transactions/:id', (req, res) => {
  const txn = transactions.find(t => t._id === req.params.id);
  if (!txn) return res.status(404).json({ error: 'Not found' });

  const customer = customers.find(c => c._id === txn.customerId);
  if (txn.status === 'pending' && req.body.status === 'paid' && customer) {
    customer.totalPending -= txn.totalAmount;
    customer.totalSpent += txn.totalAmount;
    console.log(`💰 Payment received: ₹${txn.totalAmount}`);
  } else if (txn.status === 'paid' && req.body.status === 'pending' && customer) {
    customer.totalPending += txn.totalAmount;
    customer.totalSpent -= txn.totalAmount;
    console.log(`🔄 Status reverted to pending: ₹${txn.totalAmount}`);
  }

  txn.status = req.body.status || txn.status;
  res.json(txn);
});

// Delete transaction
app.delete('/api/transactions/:id', (req, res) => {
  const idx = transactions.findIndex(t => t._id === req.params.id);
  if (idx < 0) return res.status(404).json({ error: 'Not found' });

  transactions.splice(idx, 1);
  res.json({ success: true });
});

// Dashboard
app.get('/api/dashboard', (req, res) => {
  const today = new Date().toDateString();
  const todayTxn = transactions.filter(t => new Date(t.dateTime).toDateString() === today);

  res.json({
    today: {
      totalRevenue: todayTxn.filter(t => t.status === 'paid').reduce((s, t) => s + t.totalAmount, 0),
      totalPending: todayTxn.filter(t => t.status === 'pending').reduce((s, t) => s + t.totalAmount, 0),
      invoices: todayTxn.length
    },
    overall: {
      customers: customers.length,
      transactions: transactions.length,
      totalPending: customers.reduce((s, c) => s + c.totalPending, 0),
      topCustomers: customers.slice(0, 5)
    }
  });
});

// Start server
const PORT = 3000;
app.listen(PORT, '0.0.0.0', () => {
  let ipAddress = 'localhost';
  const interfaces = os.networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const info of interfaces[name]) {
      if (info.family === 'IPv4' && !info.internal) {
        ipAddress = info.address;
      }
    }
  }

  console.log('\n' + '='.repeat(70));
  console.log('🛍️  OM SERVICES - ALL-IN-ONE APPLICATION');
  console.log('='.repeat(70));
  console.log(`\n💻 Access on this PC: http://localhost:${PORT}`);
  console.log(`📱 Access on Mobile: http://${ipAddress}:${PORT}`);
  console.log(`\n👤 Owner: ${OWNER.name}`);
  console.log(`📱 WhatsApp: ${OWNER.whatsappNumber || '(set WHATSAPP_NUMBER env var)'}`);
  console.log(`📧 Email: ${OWNER.email}`);
  console.log(`\n🎯 Just open your browser to the links above!`);
  console.log('\n💡 Everything is ready - Backend + Frontend + Database');
  console.log('\n🔐 © All Rights Reserved. | Team Alum');
  console.log('='.repeat(70) + '\n');
});
