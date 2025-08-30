import { makeAutoObservable } from 'mobx';

export interface Contractor {
  id: string;
  name: string;
  specialization: string;
  contactPerson: string;
  phoneNumber: string;
  email: string;
  rating: number;
  isActive: boolean;
}

class ContractorStore {
  contractors: Contractor[] = [];
  selectedContractor: Contractor | null = null;
  isLoading = false;
  error: string | null = null;

  constructor() {
    makeAutoObservable(this);
    this.initializeWithTestData();
  }

  // Инициализация с тестовыми данными
  private initializeWithTestData() {
    const testContractors: Contractor[] = [
      {
        id: '1',
        name: 'Elite Transport Services',
        specialization: 'Funeral Transportation',
        contactPerson: 'Michael Chen',
        phoneNumber: '+1 702 555 3456',
        email: 'michael.chen@elite-transport.com',
        rating: 4.8,
        isActive: true
      },
      {
        id: '2',
        name: 'Professional Floral Design',
        specialization: 'Funeral Flowers & Arrangements',
        contactPerson: 'Emily Rodriguez',
        phoneNumber: '+1 702 555 4567',
        email: 'emily.rodriguez@floral-design.com',
        rating: 4.6,
        isActive: true
      }
    ];

    this.contractors = testContractors;
    this.selectedContractor = testContractors[0];
  }

  // Получить список подрядчиков
  async fetchContractors() {
    this.setLoading(true);
    try {
      // Здесь будет API вызов
      // const response = await api.getContractors();
      // this.contractors = response.data;
      this.error = null;
    } catch (error) {
      this.error = 'Failed to fetch contractors';
      console.error('Error fetching contractors:', error);
    } finally {
      this.setLoading(false);
    }
  }

  // Получить подрядчика по ID
  async fetchContractorById(id: string) {
    this.setLoading(true);
    try {
      const contractor = this.contractors.find(cont => cont.id === id);
      if (contractor) {
        this.selectedContractor = contractor;
        this.error = null;
      } else {
        this.error = 'Contractor not found';
      }
    } catch (error) {
      this.error = 'Failed to fetch contractor';
      console.error('Error fetching contractor:', error);
    } finally {
      this.setLoading(false);
    }
  }

  // Обновить подрядчика
  async updateContractor(id: string, data: Partial<Contractor>) {
    this.setLoading(true);
    try {
      const index = this.contractors.findIndex(cont => cont.id === id);
      if (index !== -1) {
        this.contractors[index] = { ...this.contractors[index], ...data };
        if (this.selectedContractor?.id === id) {
          this.selectedContractor = { ...this.selectedContractor, ...data };
        }
        this.error = null;
      }
    } catch (error) {
      this.error = 'Failed to update contractor';
      console.error('Error updating contractor:', error);
    } finally {
      this.setLoading(false);
    }
  }

  // Удалить подрядчика
  async deleteContractor(id: string) {
    this.setLoading(true);
    try {
      this.contractors = this.contractors.filter(cont => cont.id !== id);
      if (this.selectedContractor?.id === id) {
        this.selectedContractor = this.contractors[0] || null;
      }
      this.error = null;
    } catch (error) {
      this.error = 'Failed to delete contractor';
      console.error('Error deleting contractor:', error);
    } finally {
      this.setLoading(false);
    }
  }

  // Создать нового подрядчика
  async createContractor(data: Omit<Contractor, 'id'>) {
    this.setLoading(true);
    try {
      const newContractor: Contractor = {
        ...data,
        id: Date.now().toString()
      };
      this.contractors.push(newContractor);
      this.error = null;
      return newContractor;
    } catch (error) {
      this.error = 'Failed to create contractor';
      console.error('Error creating contractor:', error);
      return null;
    } finally {
      this.setLoading(false);
    }
  }

  // Установить выбранного подрядчика
  setSelectedContractor(contractor: Contractor | null) {
    this.selectedContractor = contractor;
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
  get contractorCount(): number {
    return this.contractors.length;
  }

  get activeContractors(): Contractor[] {
    return this.contractors.filter(cont => cont.isActive);
  }

  get topRatedContractors(): Contractor[] {
    return [...this.contractors]
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 5);
  }
}

export const contractorStore = new ContractorStore();
