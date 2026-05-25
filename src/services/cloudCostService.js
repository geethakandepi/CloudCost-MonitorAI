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
}