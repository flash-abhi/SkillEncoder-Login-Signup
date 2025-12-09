import { _decorator, Component, sys } from 'cc';
const { ccclass } = _decorator;

declare global {
    interface Window {
        Clerk: any;
    }
}

@ccclass('ClerkAuth')
export class ClerkAuth extends Component {
    
    // STEP 1: REPLACE THIS with your Clerk Publishable Key
    // Get it from: https://dashboard.clerk.com → API Keys
    private PUBLISHABLE_KEY = "pk_test_ZHJpdmluZy1tZWVya2F0LTIzLmNsZXJrLmFjY291bnRzLmRldiQ";
    
    private isClerkLoaded = false;
    private clerk: any = null;
    
    start() {
        console.log("✅ ClerkAuth: Starting...");
        this.loadClerkScript();
    }
    
    // Load Clerk SDK from internet
    loadClerkScript() {
        console.log("📦 Loading Clerk SDK...");
        
        const script = document.createElement('script');
        // Updated correct CDN URL
        script.src = 'https://cdn.jsdelivr.net/npm/@clerk/clerk-js@5/dist/clerk.browser.js';
        script.async = true;
        script.defer = true;
        script.crossOrigin = 'anonymous';
        
        script.onload = () => {
            console.log("✅ Clerk SDK loaded successfully!");
            // Wait a moment for Clerk to initialize
            setTimeout(() => {
                this.initializeClerk();
            }, 100);
        };
        
        script.onerror = () => {
            console.error("❌ Failed to load Clerk SDK - Check internet connection");
            console.error("Trying alternative CDN...");
            this.loadClerkScriptAlternative();
        };
        
        document.head.appendChild(script);
    }
    
    // Alternative CDN if first one fails
    loadClerkScriptAlternative() {
        const script = document.createElement('script');
        script.src = 'https://unpkg.com/@clerk/clerk-js@5/dist/clerk.browser.js';
        script.async = true;
        script.defer = true;
        script.crossOrigin = 'anonymous';
        
        script.onload = () => {
            console.log("✅ Alternative CDN worked!");
            setTimeout(() => {
                this.initializeClerk();
            }, 100);
        };
        
        script.onerror = () => {
            console.error("❌ Both CDNs failed. Check internet connection.");
        };
        
        document.head.appendChild(script);
    }
    
    // Initialize Clerk
    async initializeClerk() {
        try {
            console.log("🔧 Initializing Clerk...");
            
            this.clerk = window.Clerk;
            await this.clerk.load({
                publishableKey: this.PUBLISHABLE_KEY
            });
            
            this.isClerkLoaded = true;
            console.log("✅ Clerk initialized!");
            
            // Check if user already signed in
            if (this.clerk.user) {
                console.log("👤 User already signed in:", this.clerk.user.firstName);
                this.onUserSignedIn(this.clerk.user);
            } else {
                console.log("👤 No user signed in yet");
            }
            
        } catch (error) {
            console.error("❌ Clerk initialization error:", error);
        }
    }
    
    // Call this when GoogleLogin button is clicked
    showSignInUI() {
        console.log("🔐 Opening sign-in UI...");
        
        if (!this.isClerkLoaded) {
            console.error("❌ Clerk not loaded yet! Wait a moment and try again.");
            return;
        }
        
        // Create a container for Clerk's beautiful sign-in UI
        let signInDiv = document.getElementById('clerk-signin');
        
        if (!signInDiv) {
            signInDiv = document.createElement('div');
            signInDiv.id = 'clerk-signin';
            
            // Style the popup to appear centered
            signInDiv.style.position = 'fixed';
            signInDiv.style.top = '50%';
            signInDiv.style.left = '50%';
            signInDiv.style.transform = 'translate(-50%, -50%)';
            signInDiv.style.zIndex = '9999';
            signInDiv.style.backgroundColor = 'white';
            signInDiv.style.padding = '20px';
            signInDiv.style.borderRadius = '10px';
            signInDiv.style.boxShadow = '0 4px 20px rgba(0,0,0,0.3)';
            
            document.body.appendChild(signInDiv);
        }
        
        // Mount Clerk's sign-in component
        this.clerk.mountSignIn(signInDiv, {
            afterSignInUrl: window.location.href,
            afterSignUpUrl: window.location.href
        });
        
        console.log("✅ Sign-in UI displayed!");
    }
    
    // Called when user successfully signs in
    onUserSignedIn(user: any) {
        console.log("🎉 Sign-in successful!");
        
        const userData = {
            id: user.id,
            email: user.primaryEmailAddress?.emailAddress || '',
            name: user.firstName + ' ' + user.lastName,
            firstName: user.firstName,
            lastName: user.lastName,
            imageUrl: user.imageUrl
        };
        
        console.log("👤 User Info:", userData);
        
        // Save to local storage so user stays logged in
        sys.localStorage.setItem('userEmail', userData.email);
        sys.localStorage.setItem('userName', userData.name);
        sys.localStorage.setItem('userId', userData.id);
        sys.localStorage.setItem('isLoggedIn', 'true');
        
        // Tell LoginManager that login succeeded
        this.node.emit('loginSuccess', userData);
    }
    
    // Sign out
    async signOut() {
        if (this.clerk) {
            await this.clerk.signOut();
            sys.localStorage.removeItem('userEmail');
            sys.localStorage.removeItem('userName');
            sys.localStorage.removeItem('userId');
            sys.localStorage.removeItem('isLoggedIn');
            console.log("👋 Signed out successfully");
        }
    }
    
    // Check if user is signed in
    isSignedIn() {
        return this.clerk && this.clerk.user !== null;
    }
}