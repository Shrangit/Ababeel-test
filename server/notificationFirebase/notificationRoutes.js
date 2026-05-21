// const express = require('express');
// const router = express.Router();
// const authMiddleware = require('../middlewares/authMiddleware');
// const NotificationService = require('../service/notificationService');

// // Send notification to all active customers
// router.post('/send-notification', authMiddleware, async (req, res) => {
//   try {
//     const { notification_id, title, body, image_url, notification_link } = req.body;

//     // Validation
//     if (!title || !body) {
//       return res.status(400).json({
//         success: false,
//         message: 'Title and body are required fields'
//       });
//     }

//     console.log(' Received notification request:', {
//       title,
//       body,
//       image_url,
//       notification_link
//     });

//     // Send notification
//     const result = await NotificationService.sendPushNotificationToAllCustomers({
//       title,
//       body,
//       image_url: image_url || null,
//       notification_link: notification_link || null,
//     });

//     if (result.success) {
//       return res.status(200).json({
//         success: true,
//         message: result.message,
//         data: result.data
//       });
//     } else {
//       return res.status(500).json({
//         success: false,
//         message: result.message,
//         error: result.error
//       });
//     }
//   } catch (error) {
//     console.error(' Error in send-notification route:', error);
//     return res.status(500).json({
//       success: false,
//       message: 'Internal server error',
//       error: error.message
//     });
//   }
// });

// // 👥 Get active customers with tokens (for testing)
// router.get('/active-customers', authMiddleware, async (req, res) => {
//   try {
//     const activeCustomers = await NotificationService.getActiveCustomers();
    
//     return res.status(200).json({
//       success: true,
//       message: `Found ${activeCustomers.length} active customers with tokens`,
//       data: activeCustomers
//     });
//   } catch (error) {
//     console.error(' Error fetching active customers:', error);
//     return res.status(500).json({
//       success: false,
//       message: 'Failed to fetch active customers',
//       error: error.message
//     });
//   }
// });

// module.exports = router;

const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/authMiddleware');
const NotificationService = require('../service/notificationService');
const db = require('../config/db');

// Send web notification to all active customers
router.post('/send-notification', authMiddleware, async (req, res) => {
  try {
    const { title, body, image_url, notification_link } = req.body;

    // Validation
    if (!title || !body) {
      return res.status(400).json({
        success: false,
        message: 'Title and body are required fields'
      });
    }

    console.log(' Received web notification request:', {
      title,
      body,
      image_url,
      notification_link
    });

    // Send web notification
    const result = await NotificationService.sendPushNotificationToAllCustomers({
      title,
      body,
      image_url: image_url || null,
      notification_link: notification_link || null,
    });

    if (result.success) {
      return res.status(200).json({
        success: true,
        message: result.message,
        data: result.data
      });
    } else {
      return res.status(500).json({
        success: false,
        message: result.message,
        error: result.error
      });
    }
  } catch (error) {
    console.error(' Error in send-notification route:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
});

// Send notification to specific customer
router.post('/send-to-customer/:customerId', authMiddleware, async (req, res) => {
  try {
    const { customerId } = req.params;
    const { title, body, image_url, notification_link } = req.body;

    if (!title || !body) {
      return res.status(400).json({
        success: false,
        message: 'Title and body are required fields'
      });
    }

    const result = await NotificationService.sendToCustomer(customerId, {
      title,
      body,
      image_url,
      notification_link
    });

    if (result.success) {
      return res.status(200).json({
        success: true,
        message: result.message
      });
    } else {
      return res.status(400).json({
        success: false,
        message: result.message
      });
    }
  } catch (error) {
    console.error('Error sending to customer:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

//  Get active customers with web tokens
router.get('/active-customers', authMiddleware, async (req, res) => {
  try {
    const activeCustomers = await NotificationService.getActiveCustomers();
    
    return res.status(200).json({
      success: true,
      message: `Found ${activeCustomers.length} active customers with web tokens`,
      data: activeCustomers
    });
  } catch (error) {
    console.error(' Error fetching active customers:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch active customers',
      error: error.message
    });
  }
});

// Add this to your customerRoutes.js or notificationRoutes.js
router.post('/register-fcm-token', authMiddleware, async (req, res) => {
  try {
    const { customer_id, fcm_token, device_type = 'web' } = req.body;

    if (!customer_id || !fcm_token) {
      return res.status(400).json({
        success: false,
        message: 'Customer ID and FCM token are required'
      });
    }

    // Check if customer exists
    const [customer] = await db.query(
      'SELECT customer_id FROM customers WHERE customer_id = ? AND is_active = 1',
      [customer_id]
    );

    if (customer.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Customer not found'
      });
    }

    // Save or update FCM token
    const sql = `
      INSERT INTO customer_tokens (customer_id, fcm_token, device_type, is_active) 
      VALUES (?, ?, ?, 1)
      ON DUPLICATE KEY UPDATE 
        fcm_token = VALUES(fcm_token),
        device_type = VALUES(device_type),
        is_active = 1,
        updated_at = CURRENT_TIMESTAMP
    `;

    await db.query(sql, [customer_id, fcm_token, device_type]);

    return res.status(200).json({
      success: true,
      message: 'FCM token registered successfully'
    });
  } catch (error) {
    console.error('Error registering FCM token:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to register FCM token',
      error: error.message
    });
  }
});

module.exports = router;