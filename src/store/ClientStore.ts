import { makeAutoObservable } from 'mobx';

export interface Client {
  id: string;
  name: string;
  contactPerson: string;
  phoneNumber: string;
  email: string;
  address: string;
  serviceHistory: string[];
  lastContact: Date;
  isActive: boolean;
}

class ClientStore {
  clients: Client[] = [];
  selectedClient: Client | null = null;
  isLoading = false;
  error: string | null = null;

  constructor() {
    makeAutoObservable(this);
    this.initializeWithTestData();
  }

  // Инициализация с тестовыми данными
  private initializeWithTestData() {
    const testClients: Client[] = [
      {
        id: '1',
        name: 'Smith Family',
        contactPerson: 'John Smith',
        phoneNumber: '+1 702 555 5678',
        email: 'john.smith@email.com',
        address: '123 Main St, Las Vegas, NV 89101',
        serviceHistory: ['Funeral Service - 2024', 'Memorial Planning - 2023'],
        lastContact: new Date('2024-12-01'),
        isActive: true
      },
      {
        id: '2',
        name: 'Johnson Family',
        contactPerson: 'Mary Johnson',
        phoneNumber: '+1 702 555 6789',
        email: 'mary.johnson@email.com',
        address: '456 Oak Ave, Las Vegas, NV 89102',
        serviceHistory: ['Cremation Service - 2024'],
        lastContact: new Date('2024-11-15'),
        isActive: true
      }
    ];

    this.clients = testClients;
    this.selectedClient = testClients[0];
  }

  // Получить список клиентов
  async fetchClients() {
    this.setLoading(true);
    try {
      // Здесь будет API вызов
      // const response = await api.getClients();
      // this.clients = response.data;
      this.error = null;
    } catch (error) {
      this.error = 'Failed to fetch clients';
      console.error('Error fetching clients:', error);
    } finally {
      this.setLoading(false);
    }
  }

  // Получить клиента по ID
  async fetchClientById(id: string) {
    this.setLoading(true);
    try {
      const client = this.clients.find(cl => cl.id === id);
      if (client) {
        this.selectedClient = client;
        this.error = null;
      } else {
        this.error = 'Client not found';
      }
    } catch (error) {
      this.error = 'Failed to fetch client';
      console.error('Error fetching client:', error);
    } finally {
      this.setLoading(false);
    }
  }

  // Обновить клиента
  async updateClient(id: string, data: Partial<Client>) {
    this.setLoading(true);
    try {
      const index = this.clients.findIndex(cl => cl.id === id);
      if (index !== -1) {
        this.clients[index] = { ...this.clients[index], ...data };
        if (this.selectedClient?.id === id) {
          this.selectedClient = { ...this.selectedClient, ...data };
        }
        this.error = null;
      }
    } catch (error) {
      this.error = 'Failed to update client';
      console.error('Error updating client:', error);
    } finally {
      this.setLoading(false);
    }
  }

  // Удалить клиента
  async deleteClient(id: string) {
    this.setLoading(true);
    try {
      this.clients = this.clients.filter(cl => cl.id !== id);
      if (this.selectedClient?.id === id) {
        this.selectedClient = this.clients[0] || null;
      }
      this.error = null;
    } catch (error) {
      this.error = 'Failed to delete client';
      console.error('Error deleting client:', error);
    } finally {
      this.setLoading(false);
    }
  }

  // Создать нового клиента
  async createClient(data: Omit<Client, 'id'>) {
    this.setLoading(true);
    try {
      const newClient: Client = {
        ...data,
        id: Date.now().toString()
      };
      this.clients.push(newClient);
      this.error = null;
      return newClient;
    } catch (error) {
      this.error = 'Failed to create client';
      console.error('Error creating client:', error);
      return null;
    } finally {
      this.setLoading(false);
    }
  }

  // Добавить историю услуг
  async addServiceHistory(id: string, service: string) {
    try {
      const client = this.clients.find(cl => cl.id === id);
      if (client) {
        client.serviceHistory.push(service);
        client.lastContact = new Date();
        if (this.selectedClient?.id === id) {
          this.selectedClient.serviceHistory.push(service);
          this.selectedClient.lastContact = new Date();
        }
      }
      this.error = null;
    } catch (error) {
      this.error = 'Failed to add service history';
      console.error('Error adding service history:', error);
    }
  }

  // Установить выбранного клиента
  setSelectedClient(client: Client | null) {
    this.selectedClient = client;
  }

  // Установить состояние загрузки
  setLoading(loading: boolean) {
    this.isLoading = loading;
  }

  // Очистить ошибку
  clearError() {
    this.error = null;
  }

  // Геттеры
  get clientCount(): number {
    return this.clients.length;
  }

  get activeClients(): Client[] {
    return this.clients.filter(cl => cl.isActive);
  }

  get recentClients(): Client[] {
    return [...this.clients]
      .sort((a, b) => b.lastContact.getTime() - a.lastContact.getTime())
      .slice(0, 10);
  }
}

export const clientStore = new ClientStore();
