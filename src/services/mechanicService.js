import { apiClient } from '../api/client';
import { endpoints } from '../api/endpoints';

export const mechanicService = {
  getAssignedRequests: async () => {
    const { data } = await apiClient.get(endpoints.mechanic.assignedRequests);
    return data;
  },
  updateStatus: async (serviceRequestId, payload) => {
    const { data } = await apiClient.patch(endpoints.serviceRequests.update(serviceRequestId), payload);
    return data;
  },
  createRepairNote: async (payload) => {
    const { data } = await apiClient.post(endpoints.repairNotes.create, payload);
    return data;
  },
  getRepairNotes: async (serviceRequestId) => {
    const { data } = await apiClient.get(endpoints.repairNotes.list(serviceRequestId));
    return data;
  },
};
