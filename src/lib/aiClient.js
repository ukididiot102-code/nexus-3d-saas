// Mock client to simulate backend interaction for standalone preview
class AIAgentClient {
  constructor() {
    this.token = localStorage.getItem('token');
    this.user = this._getStoredUser();
  }

  _getStoredUser() {
    try {
      return JSON.parse(localStorage.getItem('user'));
    } catch {
      return null;
    }
  }

  async request(endpoint, options = {}) {
    console.log(`[MockAPI] Request to ${endpoint}`, options);
    return {};
  }

  async signUp(email, password, name) {
    console.log('[MockAPI] Signing up', { email, name });
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const user = { id: 'user-' + Date.now(), email, name };
    const token = 'mock-token-' + Date.now();
    
    this._setSession(token, user);
    return user;
  }

  async signIn(email, password) {
    console.log('[MockAPI] Signing in', { email });
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Simulate error for specific email
    if (email === 'fail@test.com') {
        throw new Error('Invalid credentials');
    }

    const user = { id: 'user-1', email, name: email.split('@')[0] };
    const token = 'mock-token-' + Date.now();
    
    this._setSession(token, user);
    return user;
  }

  async signOut() {
    console.log('[MockAPI] Signing out');
    await new Promise(resolve => setTimeout(resolve, 500));
    this._clearSession();
  }

  async getCurrentUser() {
    await new Promise(resolve => setTimeout(resolve, 300));
    if (!this.token) return null;
    return this.user;
  }

  _setSession(token, user) {
    this.token = token;
    this.user = user;
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
  }

  _clearSession() {
    this.token = null;
    this.user = null;
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }
}

export default new AIAgentClient();