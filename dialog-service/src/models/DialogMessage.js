const pool = require('../config/database');

class DialogMessage {
  static async create(fromUserId, toUserId, text) {
    const query = `
      INSERT INTO dialog_messages (from_user_id, to_user_id, text)
      VALUES ($1, $2, $3)
      RETURNING id, created_at
    `;
    
    const values = [fromUserId, toUserId, text];
    
    try {
      const result = await pool.query(query, values);
      return result.rows[0];
    } catch (error) {
      throw error;
    }
  }
  
  static async getDialogMessages(userId1, userId2) {
    const query = `
      SELECT 
        id,
        from_user_id as "from",
        to_user_id as "to",
        text,
        created_at
      FROM dialog_messages 
      WHERE (from_user_id = $1 AND to_user_id = $2) 
         OR (from_user_id = $2 AND to_user_id = $1)
      ORDER BY created_at ASC
    `;
    
    const values = [userId1, userId2];
    
    try {
      const result = await pool.query(query, values);
      return result.rows;
    } catch (error) {
      throw error;
    }
  }
  
  static async getMessageById(messageId) {
    const query = `
      SELECT 
        id,
        from_user_id as "from",
        to_user_id as "to",
        text,
        created_at
      FROM dialog_messages 
      WHERE id = $1
    `;
    
    const values = [messageId];
    
    try {
      const result = await pool.query(query, values);
      return result.rows[0];
    } catch (error) {
      throw error;
    }
  }
  
  static async deleteMessage(messageId, userId) {
    const query = `
      DELETE FROM dialog_messages 
      WHERE id = $1 AND from_user_id = $2
      RETURNING id
    `;
    
    const values = [messageId, userId];
    
    try {
      const result = await pool.query(query, values);
      return result.rows[0];
    } catch (error) {
      throw error;
    }
  }

  static async getDialogList(userId) {
    const query = `
      SELECT DISTINCT
        CASE 
          WHEN from_user_id = $1 THEN to_user_id
          ELSE from_user_id
        END as user_id,
        MAX(created_at) as last_message_time
      FROM dialog_messages 
      WHERE from_user_id = $1 OR to_user_id = $1
      GROUP BY user_id
      ORDER BY last_message_time DESC
    `;
    
    const values = [userId];
    
    try {
      const result = await pool.query(query, values);
      return result.rows;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = DialogMessage;
