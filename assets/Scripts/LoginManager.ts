import { _decorator, Component, Node, Button } from 'cc';
import { ClerkAuth } from './ClerkAuth';
const { ccclass, property } = _decorator;

@ccclass('LoginManager')
export class LoginManager extends Component {
    
    // This will be connected to your GoogleLogin button
    @property(Button)
    googleSignInButton: Button = null;
    
    // This will be connected to ClerkAuthNode
    @property(Node)
    clerkAuthNode: Node = null;
    
    private clerkAuth: ClerkAuth = null;
    
    start() {
        console.log("🚀 LoginManager: Starting...");
        
        // Get the ClerkAuth component
        if (this.clerkAuthNode) {
            this.clerkAuth = this.clerkAuthNode.getComponent(ClerkAuth);
            console.log("✅ Found ClerkAuth component");
        } else {
            console.error("❌ ClerkAuthNode not connected!");
        }
        
        // Setup button click listener
        if (this.googleSignInButton) {
            this.googleSignInButton.node.on(Button.EventType.CLICK, this.onSignInClick, this);
            console.log("✅ Button click listener added");
        } else {
            console.error("❌ GoogleSignInButton not connected!");
        }
        
        // Listen for login success/failure
        if (this.clerkAuthNode) {
            this.clerkAuthNode.on('loginSuccess', this.onLoginSuccess, this);
            console.log("✅ Listening for login events");
        }
    }
    
    // Called when GoogleLogin button is clicked
    onSignInClick() {
        console.log("🖱️ Sign-in button clicked!");
        
        if (this.clerkAuth) {
            // Tell ClerkAuth to show the sign-in UI
            this.clerkAuth.showSignInUI();
        } else {
            console.error("❌ ClerkAuth not found!");
        }
    }
    
    // Called when login succeeds
    onLoginSuccess(userData: any) {
        console.log("🎉 Login successful!");
        console.log("Welcome:", userData.name);
        console.log("Email:", userData.email);
        
        // Hide the sign-in button since user is now logged in
        if (this.googleSignInButton) {
            this.googleSignInButton.node.active = false;
            console.log("✅ Button hidden - user is logged in");
        }
        
        // You can add more logic here, like:
        // - Show a welcome message
        // - Load the main game scene
        // - Update UI with user name
        
        // Example: Load main game scene after 2 seconds
        // this.scheduleOnce(() => {
        //     director.loadScene("GameScene");
        // }, 2);
    }
}