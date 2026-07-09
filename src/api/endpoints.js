export const endpoints = {
  auth: {
    login: '/auth/login',
  },
  vehicles: {
    list: '/vehicles',
    create: '/vehicles',
  },
  serviceRequests: {
    list: '/service-requests',
    create: '/service-requests',
    update: (id) => `/service-requests/${id}`,
  },
  mechanic: {
    assignedRequests: '/assigned-requests',
  },
  repairNotes: {
    list: (serviceRequestId) => `/repair-notes/${serviceRequestId}`,
    create: '/repair-notes',
  },
};
