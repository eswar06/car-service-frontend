export const navItems = [
  {
    label: 'Customer Dashboard',
    path: '/customer',
    icon: 'pi pi-home',
    roles: ['CUSTOMER'],
  },
  {
    label: 'Vehicles',
    path: '/customer/vehicles',
    icon: 'pi pi-car',
    roles: ['CUSTOMER'],
  },
  {
    label: 'Service Requests',
    path: '/customer/service-requests',
    icon: 'pi pi-wrench',
    roles: ['CUSTOMER'],
  },
  {
    label: 'Mechanic Dashboard',
    path: '/mechanic',
    icon: 'pi pi-home',
    roles: ['MECHANIC'],
  },
  {
    label: 'Assigned Requests',
    path: '/mechanic/assigned-requests',
    icon: 'pi pi-list-check',
    roles: ['MECHANIC'],
  },
];
