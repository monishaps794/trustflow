const express = require('express');
const router = express.Router();
const { protect, requireUser } = require('../middleware/auth');
const {
  getUserDashboard,
  getUserProfile,
  updateUserProfile,
  getUserSecurityLog,
  getUserTransactions,
  createUserTransaction,
  createRazorpayOrder,
  verifyRazorpayPayment,
  reportRazorpayFailure,
  getUserSettings,
  updateUserSettings,
  logoutUser,
  getUserNotifications,
} = require('../controllers/userController');

const handleAsync = (handler) => (req, res, next) => {
  Promise.resolve(handler(req, res, next)).catch((error) => {
    console.error(`User route failed (${req.method} ${req.originalUrl}):`, error);
    next(error);
  });
};

router.use(protect, requireUser);

router.get('/dashboard', getUserDashboard);
router.get('/profile', getUserProfile);
router.put('/profile', updateUserProfile);
router.get('/security-log', getUserSecurityLog);
router.get('/transactions', handleAsync(getUserTransactions));
router.post('/transactions', handleAsync(createUserTransaction));
router.post('/transactions/:transactionId/create-order', handleAsync(createRazorpayOrder));
router.post('/transactions/:transactionId/verify-payment', handleAsync(verifyRazorpayPayment));
router.post('/transactions/:transactionId/payment-failed', handleAsync(reportRazorpayFailure));
router.get('/settings', getUserSettings);
router.put('/settings', updateUserSettings);
router.get('/notifications', handleAsync(getUserNotifications));
router.post('/logout', logoutUser);

module.exports = router;
