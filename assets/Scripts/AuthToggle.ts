import { _decorator, Component, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('AuthToggle')
export class AuthToggle extends Component {

    @property(Node)
    loginCanvas: Node = null;

    @property(Node)
    signupCanvas: Node = null;

    showSignup() {
        this.loginCanvas.active = false;
        this.signupCanvas.active = true;
    }

    showLogin() {
        this.loginCanvas.active = true;
        this.signupCanvas.active = false;
    }
}
