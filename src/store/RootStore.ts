import { organizationStore } from './OrganizationStore';
import { contractorStore } from './ContractorStore';
import { clientStore } from './ClientStore';
import { uiStore } from './UIStore';

class RootStore {
  organizationStore = organizationStore;
  contractorStore = contractorStore;
  clientStore = clientStore;
  uiStore = uiStore;

  constructor() {
    // Здесь можно добавить инициализацию, если потребуется
  }

  // Метод для сброса всех store'ов (например, при выходе пользователя)
  reset() {
    this.organizationStore.setSelectedOrganization(null);
    this.contractorStore.setSelectedContractor(null);
    this.clientStore.setSelectedClient(null);
    this.uiStore.clearNotifications();
    this.uiStore.setActiveTab('organizations');
  }
}

export const rootStore = new RootStore();
