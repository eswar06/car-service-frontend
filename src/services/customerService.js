import { apiClient } from '../api/client';
import { endpoints } from '../api/endpoints';

export const customerService = {
  getVehicles: async () => {
    const { data } = await apiClient.get(endpoints.vehicles.list);
    return data;
  },
  createVehicle: async (payload) => {
    const { data } = await apiClient.post(endpoints.vehicles.create, payload);
    return data;
  },
  getServiceRequests: async () => {
    const { data } = await apiClient.get(endpoints.serviceRequests.list);
    return data;
  },
  createServiceRequest: async (payload) => {
    const { data } = await apiClient.post(endpoints.serviceRequests.create, payload);
    return data;
  },
  getRepairNotes: async (serviceRequestId) => {
    const { data } = await apiClient.get(endpoints.repairNotes.list(serviceRequestId));
    return data;
  },
};
