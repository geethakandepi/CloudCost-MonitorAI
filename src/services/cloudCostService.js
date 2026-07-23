import { apiClient } from './api'

export const cloudCostService = {
  getOverview(signal) {
    return apiClient.get('/dashboard/overview', { signal })
  },
  getAlerts(signal) {
    return apiClient.get('/alerts', { signal })
  },
  getAutomationRules(signal) {
    return apiClient.get('/automation/rules', { signal })
  },
  estimateArchitecture(payload, signal) {
    return apiClient.post('/architectures/estimate', payload, { signal })
  },
  saveArchitecture(payload, token, signal) {
    return apiClient.post('/architectures', payload, {
      signal,
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    })
  },
  getArchitectures(token, signal) {
    return apiClient.get('/architectures', {
      signal,
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    })
  },
}