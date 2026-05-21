const db = require("../../config/db");

const adminUserModal = {
  async getByEmail(email) {
    const sql = `
    SELECT 
      ad.*, 
      r.name AS role, 
      p.permission_key 
    FROM admins ad
    JOIN roles r ON ad.role_id = r.role_id
    LEFT JOIN permissions p ON ad.admin_id = p.admin_id
    WHERE ad.email = ?
  `;

    const [rows] = await db.query(sql, [email]);

    console.log("User fetched by email ->", rows);

    return rows;
  },

  async resetPassword(id, newPassword) {
    console.log("Id in model -> ", id);
    const sql = "update admins set  password_hash = ? where admin_id = ?";
    const result = await db.query(sql, [newPassword, id]);

    return result[0];
  },

  // async createStaff(data) {
  //   const { name, email, role_id, password_hash, image_url, permissions } =
  //     data;

  //   const insertAdminQuery = `
  //   INSERT INTO admins (name, email, role_id, password_hash, image_url)
  //   VALUES (?, ?, ?, ?, ?)
  // `;

  //   const [adminResult] = await db.query(insertAdminQuery, [
  //     name,
  //     email,
  //     role_id,
  //     password_hash,
  //     image_url,
  //   ]);

  //   const adminId = adminResult.insertId;

  //   // If permissions are passed, insert them
  //   if (permissions) {
  //     const insertPermissionsQuery = `
  //     INSERT INTO permissions (role_id, permission_key, admin_id)
  //     VALUES (?, ?, ?)
  //   `;

  //     await db.query(insertPermissionsQuery, [
  //       role_id,
  //       JSON.stringify(permissions),
  //       adminId,
  //     ]);
  //   }

  //   return adminResult;
  // },

  async createStaff(data) {
    const {
      name,
      email,
      role_id,
      password_hash,
      image_url,
      permissions,
      contact_info,
    } = data;

    const insertAdminQuery = `
    INSERT INTO admins (name, email, role_id, password_hash, image_url)
    VALUES (?, ?, ?, ?, ?)
  `;

    const [adminResult] = await db.query(insertAdminQuery, [
      name,
      email,
      role_id,
      password_hash,
      image_url,
    ]);

    const adminId = adminResult.insertId;

    if (permissions) {
      const insertPermissionsQuery = `
      INSERT INTO permissions (role_id, permission_key, admin_id)
      VALUES (?, ?, ?)
    `;

      await db.query(insertPermissionsQuery, [
        role_id,
        JSON.stringify(permissions),
        adminId,
      ]);
    }

    if (contact_info && Object.keys(contact_info).length > 0) {
      const { contact_email, phone_no, linked_in, whatsapp_no } = contact_info;

      const insertContactQuery = `
      INSERT INTO staff_contacts (contact_email, phone_no, linked_in, whatsapp_no, staff_id)
      VALUES (?, ?, ?, ?, ?)
    `;

      await db.query(insertContactQuery, [
        contact_email || null,
        phone_no || null,
        linked_in || null,
        whatsapp_no || null,
        adminId,
      ]);
    }

    return adminResult;
  },

  async getAllStaff({ page = 1, limit = 10, is_active, from, to, search }) {
    const offset = (page - 1) * limit;

    let whereClauses = [`r.name = 'STAFF'`];
    const params = [];

    // Filter by is_active
    if (is_active !== undefined) {
      whereClauses.push(`ad.is_active = ?`);
      params.push(is_active);
    }

    // Filter by date range
    if (from && to) {
      whereClauses.push(`DATE(ad.created_at) BETWEEN ? AND ?`);
      params.push(from, to);
    }

    // Search by name or email
    if (search) {
      whereClauses.push(`(ad.name LIKE ? OR ad.email LIKE ?)`);
      const searchTerm = `%${search}%`;
      params.push(searchTerm, searchTerm);
    }

    const whereSQL =
      whereClauses.length > 0 ? `WHERE ${whereClauses.join(" AND ")}` : "";

    const staffQuery = `
    SELECT 
      ad.admin_id,
      ad.name,
      ad.email,
      ad.is_active,
      ad.created_at,
      ad.image_url,
      r.name AS role,
      p.permission_key,
      sc.contact_email,
      sc.phone_no,
      sc.linked_in,
      sc.whatsapp_no
    FROM admins ad
    JOIN roles r ON ad.role_id = r.role_id
    LEFT JOIN permissions p ON ad.admin_id = p.admin_id
    LEFT JOIN staff_contacts sc ON ad.admin_id = sc.staff_id
    ${whereSQL}
    ORDER BY ad.created_at DESC
    LIMIT ? OFFSET ?
  `;

    const countQuery = `
    SELECT COUNT(*) AS count
    FROM admins ad
    JOIN roles r ON ad.role_id = r.role_id
    ${whereSQL}
  `;

    const [staffRows] = await db.query(staffQuery, [...params, limit, offset]);
    const [[{ count }]] = await db.query(countQuery, params);

    return {
      data: staffRows,
      totalItems: count,
    };
  },

  async deleteStaff(staff_id) {
    const sql = "delete from admins where admin_id = ?";
    const [results] = await db.query(sql, [staff_id]);
    return results;
  },

  // async updateStaff({
  //   staff_id,
  //   name,
  //   email,
  //   role_id,
  //   permissions,
  //   image_url,
  // }) {
  //   // Step 1: Fetch existing image_url if new one is not provided
  //   if (!image_url) {
  //     const [[existingStaff]] = await db.query(
  //       `SELECT image_url FROM admins WHERE admin_id = ?`,
  //       [staff_id]
  //     );
  //     image_url = existingStaff?.image_url || null;
  //   }

  //   // Step 2: Update staff info with existing or new image_url
  //   const updateStaffQuery = `
  //   UPDATE admins
  //   SET name = ?, email = ?, image_url = ?
  //   WHERE admin_id = ?
  // `;
  //   await db.query(updateStaffQuery, [name, email, image_url, staff_id]);

  //   // Step 3: Delete old permissions
  //   const deletePermissionsQuery = `DELETE FROM permissions WHERE admin_id = ?`;
  //   await db.query(deletePermissionsQuery, [staff_id]);

  //   // Step 4: Insert new permissions
  //   if (permissions) {
  //     const insertPermissionsQuery = `
  //     INSERT INTO permissions (role_id, permission_key, admin_id)
  //     VALUES (?, ?, ?)
  //   `;
  //     await db.query(insertPermissionsQuery, [
  //       role_id,
  //       JSON.stringify(permissions),
  //       staff_id,
  //     ]);
  //   }

  //   return { success: true };
  // },

  // async updateStaff({
  //   staff_id,
  //   name,
  //   email,
  //   role_id,
  //   permissions,
  //   image_url,
  //   contact_info,
  // }) {
  //   // Step 1: Preserve existing image if not updated
  //   if (!image_url) {
  //     const [[existingStaff]] = await db.query(
  //       `SELECT image_url FROM admins WHERE admin_id = ?`,
  //       [staff_id]
  //     );
  //     image_url = existingStaff?.image_url || null;
  //   }

  //   // Step 2: Update basic admin info
  //   const updateStaffQuery = `
  //   UPDATE admins
  //   SET name = ?, email = ?, image_url = ?
  //   WHERE admin_id = ?
  // `;
  //   await db.query(updateStaffQuery, [name, email, image_url, staff_id]);

  //   // Step 3: Update or insert contact_info if provided
  //   if (contact_info && Object.keys(contact_info).length > 0) {
  //     const { contact_email, phone_no, linked_in, whatsapp_no } = contact_info;

  //     // Check if contact info already exists
  //     const [existingContacts] = await db.query(
  //       `SELECT contact_id FROM staff_contacts WHERE staff_id = ?`,
  //       [staff_id]
  //     );

  //     if (existingContacts.length > 0) {
  //       // Update existing contact
  //       const updateContactQuery = `
  //       UPDATE staff_contacts
  //       SET contact_email = ?, phone_no = ?, linked_in = ?, whatsapp_no = ?
  //       WHERE staff_id = ?
  //     `;
  //       await db.query(updateContactQuery, [
  //         contact_email,
  //         phone_no,
  //         linked_in,
  //         whatsapp_no,
  //         staff_id,
  //       ]);
  //     } else {
  //       // Insert new contact
  //       const insertContactQuery = `
  //       INSERT INTO staff_contacts (contact_email, phone_no, linked_in, whatsapp_no, staff_id)
  //       VALUES (?, ?, ?, ?, ?)
  //     `;
  //       await db.query(insertContactQuery, [
  //         contact_email,
  //         phone_no,
  //         linked_in,
  //         whatsapp_no,
  //         staff_id,
  //       ]);
  //     }
  //   }

  //   // Step 4: Update permissions
  //   const deletePermissionsQuery = `DELETE FROM permissions WHERE admin_id = ?`;
  //   await db.query(deletePermissionsQuery, [staff_id]);

  //   if (permissions) {
  //     const insertPermissionsQuery = `
  //     INSERT INTO permissions (role_id, permission_key, admin_id)
  //     VALUES (?, ?, ?)
  //   `;
  //     await db.query(insertPermissionsQuery, [
  //       role_id,
  //       JSON.stringify(permissions),
  //       staff_id,
  //     ]);
  //   }

  //   return { success: true };
  // },

  async updateStaff({
    staff_id,
    name,
    email,
    role_id,
    permissions,
    image_url,
    contact_info,
  }) {
    // Step 1: Preserve existing image if not updated
    if (!image_url) {
      const [[existingStaff]] = await db.query(
        `SELECT image_url FROM admins WHERE admin_id = ?`,
        [staff_id]
      );
      image_url = existingStaff?.image_url || null;
    }

    // Step 2: Update basic admin info
    const updateStaffQuery = `
    UPDATE admins
    SET name = ?, email = ?, image_url = ?
    WHERE admin_id = ?
  `;
    await db.query(updateStaffQuery, [name, email, image_url, staff_id]);

    // Step 3: Update or insert contact_info if provided
    if (contact_info && Object.keys(contact_info).length > 0) {
      const { contact_email, phone_no, linked_in, whatsapp_no } = contact_info;

      const [existingContacts] = await db.query(
        `SELECT contact_id FROM staff_contacts WHERE staff_id = ?`,
        [staff_id]
      );

      if (existingContacts.length > 0) {
        const updateContactQuery = `
        UPDATE staff_contacts
        SET contact_email = ?, phone_no = ?, linked_in = ?, whatsapp_no = ?
        WHERE staff_id = ?
      `;
        await db.query(updateContactQuery, [
          contact_email,
          phone_no,
          linked_in,
          whatsapp_no,
          staff_id,
        ]);
      } else {
        const insertContactQuery = `
        INSERT INTO staff_contacts (contact_email, phone_no, linked_in, whatsapp_no, staff_id)
        VALUES (?, ?, ?, ?, ?)
      `;
        await db.query(insertContactQuery, [
          contact_email,
          phone_no,
          linked_in,
          whatsapp_no,
          staff_id,
        ]);
      }
    }
    console.log("permissions in update ->", permissions)

    // ✅ Step 4: Conditionally update permissions
    if (permissions !== undefined && permissions !== null) {
      // Delete existing permissions
      await db.query(`DELETE FROM permissions WHERE admin_id = ?`, [staff_id]);

      // Insert new permissions
      const insertPermissionsQuery = `
      INSERT INTO permissions (role_id, permission_key, admin_id)
      VALUES (?, ?, ?)
    `;
      await db.query(insertPermissionsQuery, [
        role_id,
        JSON.stringify(permissions),
        staff_id,
      ]);
    }

    return { success: true };
  },
  
  toggleStaffStatus: async (admin_id, is_active) => {
    const sql = `UPDATE admins SET is_active = ? WHERE admin_id = ?`;

    try {
      const [result] = await db.query(sql, [is_active, admin_id]);
      return result.affectedRows > 0;
    } catch (error) {
      throw new Error("Error toggling city status: " + error.message);
    }
  },

  async getStaffDetailById(staff_id) {
    const query = `
    SELECT 
      ad.admin_id,
      ad.name,
      ad.email,
      ad.image_url,
      ad.created_at,
      ad.is_active,
      r.name AS role,
      p.permission_key,
      sc.contact_email,
      sc.phone_no,
      sc.linked_in,
      sc.whatsapp_no
    FROM admins ad
    JOIN roles r ON ad.role_id = r.role_id
    LEFT JOIN permissions p ON ad.admin_id = p.admin_id
    LEFT JOIN staff_contacts sc ON ad.admin_id = sc.staff_id
    WHERE ad.admin_id = ?
    LIMIT 1
  `;

    const [rows] = await db.query(query, [staff_id]);

    return rows[0];
  },
};

module.exports = adminUserModal;
