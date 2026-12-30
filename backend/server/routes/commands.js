const express = require('express');
const router = express.Router();
const admin = require('../firebase/admin');

// send command to device
router.post('/:deviceId', async (req, res) => {
  try {
    const { deviceId } = req.params;
    const { type, params } = req.body;
    
    const command = {
      type,
      params: params || {},
      timestamp: Date.now(),
      executed: false
    };
    
    const commandRef = await admin.database()
      .ref(`devices/${deviceId}/commands`)
      .push(command);
    
    // log activity
    await admin.database()
      .ref(`activity_logs/${deviceId}`)
      .push({
        action: 'command_sent',
        details: { type, command_id: commandRef.key },
        timestamp: Date.now()
      });
    
    res.json({ success: true, commandId: commandRef.key });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// get command history
router.get('/:deviceId/history', async (req, res) => {
  try {
    const { deviceId } = req.params;
    const limit = parseInt(req.query.limit) || 50;
    
    const snapshot = await admin.database()
      .ref(`devices/${deviceId}/commands`)
      .limitToLast(limit)
      .once('value');
    
    const commands = [];
    snapshot.forEach(child => {
      commands.push({
        id: child.key,
        ...child.val()
      });
    });
    
    res.json({ commands });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
