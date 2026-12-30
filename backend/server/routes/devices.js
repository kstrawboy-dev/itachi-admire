const express = require('express');
const router = express.Router();
const admin = require('../firebase/admin');

// get all devices
router.get('/', async (req, res) => {
  try {
    const snapshot = await admin.database().ref('devices').once('value');
    const devices = snapshot.val() || {};
    
    const deviceList = Object.keys(devices).map(id => ({
      id,
      ...devices[id]
    }));
    
    res.json({ devices: deviceList });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// get specific device
router.get('/:deviceId', async (req, res) => {
  try {
    const { deviceId } = req.params;
    const snapshot = await admin.database()
      .ref(`devices/${deviceId}`)
      .once('value');
    
    if (!snapshot.exists()) {
      return res.status(404).json({ error: 'Device not found' });
    }
    
    res.json({ device: snapshot.val() });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// update device
router.patch('/:deviceId', async (req, res) => {
  try {
    const { deviceId } = req.params;
    const updates = req.body;
    
    await admin.database()
      .ref(`devices/${deviceId}`)
      .update(updates);
    
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// delete device
router.delete('/:deviceId', async (req, res) => {
  try {
    const { deviceId } = req.params;
    
    await admin.database()
      .ref(`devices/${deviceId}`)
      .remove();
    
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
