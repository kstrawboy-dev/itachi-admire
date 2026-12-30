package com.itachi.admire.firebase

import android.content.Context
import android.content.SharedPreferences
import com.google.firebase.auth.FirebaseAuth
import com.google.firebase.database.FirebaseDatabase
import java.util.*

class FirebaseManager(private val context: Context) {

    private val auth: FirebaseAuth = FirebaseAuth.getInstance()
    private val database: FirebaseDatabase = FirebaseDatabase.getInstance()
    private val prefs: SharedPreferences = context.getSharedPreferences(
        "itachi_admire_prefs",
        Context.MODE_PRIVATE
    )

    fun isUserAuthenticated(): Boolean {
        return auth.currentUser != null
    }

    fun getDeviceId(): String {
        var deviceId = prefs.getString("device_id", null)
        if (deviceId == null) {
            deviceId = UUID.randomUUID().toString()
            prefs.edit().putString("device_id", deviceId).apply()
        }
        return deviceId
    }

    fun registerDevice(deviceInfo: Map<String, Any>, callback: (Boolean) -> Unit) {
        val deviceId = getDeviceId()
        database.getReference("devices")
            .child(deviceId)
            .setValue(deviceInfo)
            .addOnCompleteListener { task ->
                callback(task.isSuccessful)
            }
    }

    fun updateDeviceData(data: Map<String, Any>) {
        val deviceId = getDeviceId()
        database.getReference("devices")
            .child(deviceId)
            .updateChildren(data)
    }

    fun logActivity(action: String, details: Map<String, Any>) {
        val deviceId = getDeviceId()
        val logEntry = mapOf(
            "action" to action,
            "timestamp" to System.currentTimeMillis(),
            "details" to details
        )
        database.getReference("activity_logs")
            .child(deviceId)
            .push()
            .setValue(logEntry)
    }
}
