// const admin = require('./firebase-admin');
// const db = require('../config/db');

// class NotificationService {

//   // Send web notification to all active customers
//   static async sendPushNotificationToAllCustomers(notificationData) {
//     try {
//       console.log(' Starting to send web push notification...');

//       // Get all active customers with FCM tokens
//       const activeCustomers = await this.getActiveCustomers();

//       // Extract FCM tokens
//       const tokens = activeCustomers
//         .filter(customer => customer.fcm_token && customer.fcm_token !== '')
//         .map(customer => customer.fcm_token);

//       console.log(` Found ${tokens.length} active customers with FCM tokens`);

//       if (tokens.length === 0) {
//         return {
//           success: false,
//           message: 'No active customers with FCM tokens found'
//         };
//       }

//       // Prepare web notification message
//       const message = {
//         notification: {
//           title: notificationData.title,
//           body: notificationData.body,
//           icon: notificationData.image_url || '/icon-192x192.png', // Default icon
//           image: notificationData.image_url || '', // Large image for notification
//         },
//         data: {
//           click_action: notificationData.notification_link || '/', // URL to open when clicked
//           notification_link: notificationData.notification_link || '',
//           type: 'broadcast',
//           title: notificationData.title,
//           body: notificationData.body,
//           image_url: notificationData.image_url || '',
//           icon: notificationData.image_url || '/icon-192x192.png',
//           // Web-specific data
//           requireInteraction: 'true', // Keep notification until user interacts
//           badge: '/badge-72x72.png', // Badge icon
//           tag: 'general-notification', // Group notifications
//         },
//         webpush: {
//           headers: {
//             Urgency: 'high', // high, normal, low
//           },
//           notification: {
//             icon: notificationData.image_url || '/icon-192x192.png',
//             badge: '/badge-72x72.png',
//             actions: [
//               {
//                 action: 'open',
//                 title: 'Open App',
//                 icon: '/icon-72x72.png'
//               },
//               {
//                 action: 'close',
//                 title: 'Dismiss',
//                 icon: '/close-icon.png'
//               }
//             ],
//             // Web-specific notification options
//             requireInteraction: true, // Keep visible until clicked
//             silent: false,
//             vibrate: [200, 100, 200], // Vibration pattern
//             tag: 'general', // Group similar notifications
//             renotify: true, // Renotify when replacing
//             // For Chrome specific features
//             chrome_icon: notificationData.image_url || '/icon-192x192.png',
//             image: notificationData.image_url || '',
//           },
//           fcm_options: {
//             link: notificationData.notification_link || '/',
//           }
//         },
//         tokens: tokens,
//       };

//       console.log(' Sending web notification to:', tokens.length, 'devices');

//       // Send multicast message
//       const response = await admin.messaging().sendEachForMulticast(message);

//       console.log(' Web notification sent successfully:', {
//         successCount: response.successCount,
//         failureCount: response.failureCount
//       });

//       // Log failures for debugging
//       if (response.failureCount > 0) {
//         response.responses.forEach((resp, idx) => {
//           if (!resp.success) {
//             console.error(`Failed to send to token ${tokens[idx]}:`, resp.error);

//             // Remove invalid tokens from database
//             if (resp.error && resp.error.code === 'messaging/registration-token-not-registered') {
//               this.removeInvalidToken(tokens[idx]);
//             }
//           }
//         });
//       }

//       return {
//         success: true,
//         message: `Web notification sent to ${response.successCount} devices successfully`,
//         data: {
//           successCount: response.successCount,
//           failureCount: response.failureCount,
//           totalSent: tokens.length
//         },
//       };
//     } catch (error) {
//       console.error(' Error sending web notification:', error);
//       return {
//         success: false,
//         message: 'Failed to send web notification',
//         error: error.message,
//       };
//     }
//   }

//   // Get active customers with FCM tokens (web tokens)
//   static async getActiveCustomers() {
//     try {
//       const sql = `
//         SELECT c.customer_id, c.first_name, c.last_name, c.email, c.phone_number,
//                c.is_active, ct.fcm_token, ct.device_type
//         FROM customers c
//         LEFT JOIN customer_tokens ct ON c.customer_id = ct.customer_id
//         WHERE c.is_active = 1
//           AND (ct.fcm_token IS NOT NULL AND ct.fcm_token != '')
//           AND ct.is_active = 1
//           AND ct.device_type IN ('web', 'chrome', 'browser') -- Filter for web tokens
//       `;

//       const [customers] = await db.query(sql);
//       console.log(` Found ${customers.length} active customers with web tokens`);
//       return customers;
//     } catch (error) {
//       console.error(' Error fetching active customers:', error);
//       return [];
//     }
//   }

//   // Remove invalid FCM tokens
//   static async removeInvalidToken(fcmToken) {
//     try {
//       const sql = 'UPDATE customer_tokens SET is_active = 0 WHERE fcm_token = ?';
//       await db.query(sql, [fcmToken]);
//       console.log(`Removed invalid token: ${fcmToken}`);
//     } catch (error) {
//       console.error('Error removing invalid token:', error);
//     }
//   }

//   // Send to specific customer
//   static async sendToCustomer(customerId, notificationData) {
//     try {
//       // Get customer's FCM token
//       const sql = `
//         SELECT fcm_token FROM customer_tokens
//         WHERE customer_id = ? AND is_active = 1
//         AND device_type IN ('web', 'chrome', 'browser')
//       `;
//       const [tokens] = await db.query(sql, [customerId]);

//       if (tokens.length === 0) {
//         return { success: false, message: 'No active web token found for customer' };
//       }

//       const message = {
//         notification: {
//           title: notificationData.title,
//           body: notificationData.body,
//           icon: notificationData.image_url || '/icon-192x192.png',
//         },
//         data: {
//           click_action: notificationData.notification_link || '/',
//           type: 'personal',
//           customer_id: customerId.toString(),
//         },
//         webpush: {
//           notification: {
//             icon: notificationData.image_url || '/icon-192x192.png',
//             requireInteraction: true,
//             actions: [
//               {
//                 action: 'view',
//                 title: 'View Details'
//               }
//             ]
//           }
//         },
//         token: tokens[0].fcm_token,
//       };

//       const response = await admin.messaging().send(message);
//       return { success: true, message: 'Notification sent successfully' };
//     } catch (error) {
//       console.error('Error sending to customer:', error);
//       return { success: false, message: error.message };
//     }
//   }
// }

// module.exports = NotificationService;

const admin = require("./firebase-admin");
const db = require("../config/db");

class NotificationService {
  // Send web notification to all active customers
  static async sendPushNotificationToAllCustomers(notificationData) {
    try {
      console.log(" Starting to send web push notification...");

      // Get all active customers with FCM tokens
      const activeCustomers = await this.getActiveCustomers();

      console.log(` Found ${activeCustomers.length} active customers`);

      // Extract FCM tokens
      const tokens = activeCustomers
        .filter((customer) => customer.fcm_token && customer.fcm_token !== "")
        .map((customer) => customer.fcm_token);

      console.log(` Found ${tokens.length} active customers with FCM tokens`);

      if (tokens.length === 0) {
        return {
          success: false,
          message: "No active customers with FCM tokens found",
        };
      }

      // Prepare web notification message - FIXED VERSION
      // const message = {
      //   tokens: tokens,

      //   notification: {
      //     title: notificationData.title,
      //     body: notificationData.body,
      //   },

      //   webpush: {
      //     headers: {
      //       Urgency: "high",
      //     },
      //     notification: {
      //       title: notificationData.title,
      //       body: notificationData.body,
      //       icon: notificationData.image_url || "/icon-192x192.png",
      //       image: notificationData.image_url || "",
      //       badge: "/badge-72x72.png",
      //     },
      //     fcm_options: {
      //       link: notificationData.notification_link || "/",
      //     },
      //   },

      //   data: {
      //     title: notificationData.title,
      //     body: notificationData.body,
      //     image: notificationData.image_url || "",
      //     link: notificationData.notification_link || "/",
      //   },
      // };

      const message = {
        tokens: tokens,
        // Base notification for all platforms
        notification: {
          title: notificationData.title,
          body: notificationData.body,
        },
        webpush: {
          headers: {
            Urgency: "high",
          },
          notification: {
            title: notificationData.title,
            body: notificationData.body,
            icon: notificationData.image_url || "/icon-192x192.png",
            image: notificationData.image_url || "",
            badge: "/badge-72x72.png",
            // Isse notification tab tak nahi jayegi jab tak user click na kare
            requireInteraction: true,
          },
          fcm_options: {
            link: notificationData.notification_link || "/",
          },
        },
        // Data part (Keep it simple)
        data: {
          click_action: notificationData.notification_link || "/",
        },
      };

      console.log(" Sending web notification to:", tokens.length, "devices");

      // Send multicast message
      const response = await admin.messaging().sendEachForMulticast(message);

      console.log(" Web notification sent successfully:", {
        successCount: response.successCount,
        failureCount: response.failureCount,
      });

      // Log failures for debugging
      if (response.failureCount > 0) {
        response.responses.forEach((resp, idx) => {
          if (!resp.success) {
            console.error(
              `Failed to send to token ${tokens[idx].substring(0, 20)}...:`,
              resp.error.message,
            );

            // Remove invalid tokens from database
            if (
              resp.error &&
              resp.error.code === "messaging/registration-token-not-registered"
            ) {
              this.removeInvalidToken(tokens[idx]);
            }
          }
        });
      }

      return {
        success: true,
        message: `Web notification sent to ${response.successCount} devices successfully`,
        data: {
          successCount: response.successCount,
          failureCount: response.failureCount,
          totalSent: tokens.length,
        },
      };
    } catch (error) {
      console.error(" Error sending web notification:", error);
      return {
        success: false,
        message: "Failed to send web notification",
        error: error.message,
      };
    }
  }

  // Get active customers with FCM tokens (web tokens)
  static async getActiveCustomers() {
    try {
      const sql = `
        SELECT c.customer_id, c.first_name, c.last_name, c.email, c.phone_number,
               c.is_active, ct.fcm_token, ct.device_type
        FROM customers c
        LEFT JOIN customer_tokens ct ON c.customer_id = ct.customer_id
        WHERE c.is_active = 1 
          AND (ct.fcm_token IS NOT NULL AND ct.fcm_token != '')
          AND ct.is_active = 1
          AND ct.device_type IN ('web', 'browser')
      `;

      const [customers] = await db.query(sql);

      console.log("customers -> ", customers);

      console.log(
        ` Found ${customers.length} active customers with web tokens`,
      );
      return customers;
    } catch (error) {
      console.error(" Error fetching active customers:", error);
      return [];
    }
  }

  // Remove invalid FCM tokens
  static async removeInvalidToken(fcmToken) {
    try {
      const sql =
        "UPDATE customer_tokens SET is_active = 0 WHERE fcm_token = ?";
      await db.query(sql, [fcmToken]);
      console.log(`Removed invalid token: ${fcmToken.substring(0, 20)}...`);
    } catch (error) {
      console.error("Error removing invalid token:", error);
    }
  }

  // Send to specific customer
  static async sendToCustomer(customerId, notificationData) {
    try {
      // Get customer's FCM token
      const sql = `
        SELECT fcm_token FROM customer_tokens 
        WHERE customer_id = ? AND is_active = 1 
        AND device_type IN ('web', 'browser')
      `;
      const [tokens] = await db.query(sql, [customerId]);

      if (tokens.length === 0) {
        return {
          success: false,
          message: "No active web token found for customer",
        };
      }

      const message = {
        notification: {
          title: notificationData.title,
          body: notificationData.body,
        },
        data: {
          click_action: notificationData.notification_link || "/",
          type: "personal",
        },
        webpush: {
          notification: {
            icon: notificationData.image_url || "/icon-192x192.png",
            requireInteraction: true,
          },
        },
        token: tokens[0].fcm_token,
      };

      const response = await admin.messaging().send(message);
      return {
        success: true,
        message: "Notification sent successfully",
        data: response,
      };
    } catch (error) {
      console.error("Error sending to customer:", error);
      return { success: false, message: error.message };
    }
  }
}

module.exports = NotificationService;
