package com.itachi.admire.service

import android.app.*
import android.content.Context
import android.content.Intent
import android.os.Build
import android.os.IBinder
import androidx.core.app.NotificationCompat
import com.google.firebase.database.*
import com.itachi.admire.R
import com.itachi.admire.firebase.FirebaseManager
import com.itachi.admire.utils.PermissionManager

class ConnectionService : Service() {

    private lateinit var firebaseManager: FirebaseManager
    private lateinit var permissionManager: PermissionManager
    private var databaseRef: DatabaseReference? = null
    private var deviceId: String? = null

    companion object {
        private const val CHANNEL_ID = "itachi_admire_channel"
        private const val NOTIFICATION_ID = 1001
    }

    override fun onCreate() {
        super.onCreate()
        firebaseManager = FirebaseManager(this)
        permissionManager = PermissionManager(this)
        deviceId = firebaseManager.getDeviceId()

        createNotificationChannel()
        startForegroundNotification()
        setupFirebaseConnection()
    }

    private fun createNotificationChannel() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            val channel = NotificationChannel(
                CHANNEL_ID,
                "Device Connection",
                NotificationManager.IMPORTANCE_LOW
            ).apply {
                description = "Maintains connection to ITACHI ADMIRE server"
            }

            val notificationManager = getSystemService(Context.NOTIFICATION_SERVICE) 
                as NotificationManager
            notificationManager.createNotificationChannel(channel)
        }
    }

    private fun startForegroundNotification() {
        val notification = NotificationCompat.Builder(this, CHANNEL_ID)
            .setContentTitle("ITACHI ADMIRE")
            .setContentText("Device connected and synchronized")
            .setSmallIcon(R.drawable.ic_notification)
            .setPriority(NotificationCompat.PRIORITY_LOW)
            .build()

        startForeground(NOTIFICATION_ID, notification)
    }

    private fun setupFirebaseConnection() {
        deviceId?.let { id ->
            databaseRef = FirebaseDatabase.getInstance()
                .getReference("devices")
                .child(id)

            // update online status
            updateOnlineStatus(true)

            // listen for commands
            databaseRef?.child("commands")?.addChildEventListener(
                object : ChildEventListener {
                    override fun onChildAdded(snapshot: DataSnapshot, previousChildName: String?) {
                        handleCommand(snapshot)
                    }

                    override fun onChildChanged(snapshot: DataSnapshot, previousChildName: String?) {}
                    override fun onChildRemoved(snapshot: DataSnapshot) {}
                    override fun onChildMoved(snapshot: DataSnapshot, previousChildName: String?) {}
                    override fun onCancelled(error: DatabaseError) {}
                }
            )
        }
    }

    private fun updateOnlineStatus(online: Boolean) {
        val status = mapOf(
            "online" to online,
            "last_seen" to ServerValue.TIMESTAMP,
            "permissions" to permissionManager.getGrantedPermissions()
        )
        databaseRef?.updateChildren(status)
    }

    private fun handleCommand(snapshot: DataSnapshot) {
        val command = snapshot.child("type").getValue(String::class.java) ?: return
        val params = snapshot.child("params").value as? Map<*, *>

        when (command) {
            "get_location" -> handleLocationCommand()
            "take_photo" -> handlePhotoCommand()
            "record_audio" -> handleAudioCommand(params)
            "get_contacts" -> handleContactsCommand()
            "get_sms" -> handleSmsCommand()
        }

        // mark command as executed
        snapshot.ref.child("executed").setValue(true)
        snapshot.ref.child("executed_at").setValue(ServerValue.TIMESTAMP)
    }

    private fun handleLocationCommand() {
        // implementation for location retrieval
        // requires ACCESS_FINE_LOCATION permission
    }

    private fun handlePhotoCommand() {
        // implementation for photo capture
        // requires CAMERA permission
    }

    private fun handleAudioCommand(params: Map<*, *>?) {
        // implementation for audio recording
        // requires RECORD_AUDIO permission
        val duration = params?.get("duration") as? Long ?: 30
    }

    private fun handleContactsCommand() {
        // implementation for contacts retrieval
        // requires READ_CONTACTS permission
    }

    private fun handleSmsCommand() {
        // implementation for SMS retrieval
        // requires READ_SMS permission
    }

    override fun onDestroy() {
        super.onDestroy()
        updateOnlineStatus(false)
    }

    override fun onBind(intent: Intent?): IBinder? = null
}
