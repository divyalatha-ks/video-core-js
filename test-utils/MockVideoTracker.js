/**
 * Enhanced MockVideoTracker for all New Relic video player repositories
 * 
 * Supports: video-shaka-js, video-jw-js, video-videojs, video-hls-js
 * Compatible with: Jest, Mocha, and other testing frameworks
 * 
 * This replaces individual MockVideoTracker implementations across all player repos
 * ensuring consistency and easier maintenance when video-core API changes.
 */
class MockVideoTracker {
  constructor(player, options = {}) {
    this.player = player;
    this.options = options;
    this.tag = player?.getMediaElement?.() || player || {
      addEventListener: this._createMockFn(),
      removeEventListener: this._createMockFn()
    };
    
    // Track method calls for test verification
    this._methodCalls = new Map();
  }

  // Framework-agnostic mock function creator
  _createMockFn() {
    // Support Jest, Sinon, or plain functions
    if (typeof jest !== 'undefined' && jest.fn) {
      return jest.fn();
    }
    return () => {}; // Fallback for other frameworks
  }

  // Enhanced tracking of method calls
  _trackCall(methodName, args) {
    if (!this._methodCalls.has(methodName)) {
      this._methodCalls.set(methodName, []);
    }
    this._methodCalls.get(methodName).push(args);
  }

  // Core VideoTracker methods with call tracking
  sendDownload(data) { this._trackCall('sendDownload', data); }
  sendRequest(data) { this._trackCall('sendRequest', data); }
  sendResume(data) { this._trackCall('sendResume', data); }
  sendStart(data) { this._trackCall('sendStart', data); }
  sendPause(data) { this._trackCall('sendPause', data); }
  sendSeekStart(data) { this._trackCall('sendSeekStart', data); }
  sendSeekEnd(data) { this._trackCall('sendSeekEnd', data); }
  sendBufferStart(data) { this._trackCall('sendBufferStart', data); }
  sendBufferEnd(data) { this._trackCall('sendBufferEnd', data); }
  sendRenditionChanged(data) { this._trackCall('sendRenditionChanged', data); }
  sendError(data) { this._trackCall('sendError', data); }
  sendEnd(data) { this._trackCall('sendEnd', data); }

  // Enhanced methods for video-core v4.1.1 features
  sendVideoAction(action, data) { this._trackCall('sendVideoAction', { action, data }); }
  sendVideoCustomAction(action, data) { this._trackCall('sendVideoCustomAction', { action, data }); }
  setHarvestInterval(interval) { this._trackCall('setHarvestInterval', interval); }
  setUserId(userId) { this._trackCall('setUserId', userId); }

  // Test helper methods
  getMethodCalls(methodName) { return this._methodCalls.get(methodName) || []; }
  getLastCall(methodName) { 
    const calls = this.getMethodCalls(methodName);
    return calls[calls.length - 1];
  }
  wasMethodCalled(methodName) { return this._methodCalls.has(methodName); }
  resetCalls() { this._methodCalls.clear(); }

  // Parent class compatibility methods
  setPlayer(player, tag) {
    this.player = player;
    this.tag = tag || this.tag;
  }
}

module.exports = MockVideoTracker;
module.exports.MockVideoTracker = MockVideoTracker;
