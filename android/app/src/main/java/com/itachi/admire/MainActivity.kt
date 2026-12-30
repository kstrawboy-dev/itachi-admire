package com.itachi.admire

import android.content.Intent
import android.os.Bundle
import androidx.appcompat.app.AppCompatActivity
import androidx.navigation.NavController
import androidx.navigation.fragment.NavHostFragment
import androidx.navigation.ui.setupWithNavController
import com.google.android.material.bottomnavigation.BottomNavigationView
import com.itachi.admire.auth.AuthActivity
import com.itachi.admire.firebase.FirebaseManager

class MainActivity : AppCompatActivity() {

    private lateinit var navController: NavController
    private lateinit var firebaseManager: FirebaseManager

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)

        firebaseManager = FirebaseManager(this)

        // check authentication
        if (!firebaseManager.isUserAuthenticated()) {
            startActivity(Intent(this, AuthActivity::class.java))
            finish()
            return
        }

        setupNavigation()
        startConnectionService()
    }

    private fun setupNavigation() {
        val navHostFragment = supportFragmentManager
            .findFragmentById(R.id.nav_host_fragment) as NavHostFragment
        navController = navHostFragment.navController

        val bottomNav = findViewById<BottomNavigationView>(R.id.bottom_navigation)
        bottomNav.setupWithNavController(navController)
    }

    private fun startConnectionService() {
        val serviceIntent = Intent(this, ConnectionService::class.java)
        startForegroundService(serviceIntent)
    }
}
