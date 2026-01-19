/**
 * Shared test utilities for New Relic Video Core
 * Provides centralized mock implementations for all video player repositories
 */

const MockVideoTracker = require('./MockVideoTracker');
const { createMockShakaPlayer, createMockVideoJs, createMockJWPlayer, createMockFn } = require('./mockPlayer');

module.exports = {
  MockVideoTracker,
  createMockShakaPlayer,
  createMockVideoJs,
  createMockJWPlayer,
  createMockFn
};