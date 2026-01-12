/**
 * Shared Test Utils for New Relic Video Trackers
 * 
 * This package provides centralized mock implementations for all video player
 * tracker repositories, ensuring consistency and easier maintenance.
 * 
 * Usage:
 * const { MockVideoTracker, createMockShakaPlayer } = require('@newrelic/video-core/test-utils');
 */

const MockVideoTracker = require('./MockVideoTracker');
const { createMockShakaPlayer, createMockJWPlayer, createMockVideoJs } = require('./mockPlayer');

module.exports = {
  // Main mock classes
  MockVideoTracker,
  
  // Player mock factories
  createMockShakaPlayer,
  createMockJWPlayer,
  createMockVideoJs,
  
  // Convenience factory for common test patterns
  createTestSuite: (playerType, config = {}) => {
    const mockPlayers = {
      shaka: createMockShakaPlayer(config.player),
      jw: createMockJWPlayer(config.player),
      videojs: createMockVideoJs(config.player)
    };
    
    return {
      mockPlayer: mockPlayers[playerType] || createMockShakaPlayer(config.player),
      MockVideoTracker,
      config
    };
  }
};
