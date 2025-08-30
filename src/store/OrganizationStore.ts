import { makeAutoObservable } from 'mobx';

export interface Organization {
  id: string;
  name: string;
  agreement: string;
  businessEntity: string;
  companyType: string;
  responsiblePerson: string;
  phoneNumber: string;
  email: string;
  photos: string[];
}

class OrganizationStore {
  organizations: Organization[] = [];
  selectedOrganization: Organization | null = null;
  isLoading = false;
  error: string | null = null;

  constructor() {
    makeAutoObservable(this);
    this.initializeWithTestData();
  }

  // Инициализация с тестовыми данными
  private initializeWithTestData() {
    const testOrganizations: Organization[] = [
      {
        id: '1',
        name: 'Eternal Rest Funeral Home',
        agreement: '1624/2-24 / 03.12.2024',
        businessEntity: 'Partnership',
        companyType: 'Funeral Home, Logistics services',
        responsiblePerson: 'David Rosenberg',
        phoneNumber: '+1 702 555 2345',
        email: 'david_rosenberg88@gmail.com',
        photos: ['image 1.jpg', 'image 2.jpg', 'image 3.jpg']
      },
      {
        id: '2',
        name: 'Memorial Services Inc',
        agreement: '1625/1-15 / 15.01.2025',
        businessEntity: 'Corporation',
        companyType: 'Funeral Services, Cremation',
        responsiblePerson: 'Sarah Johnson',
        phoneNumber: '+1 702 555 1234',
        email: 'sarah.johnson@memorial.com',
        photos: ['image 1.jpg', 'image 3.jpg']
      }
    ];

    this.organizations = testOrganizations;
    this.selectedOrganization = testOrganizations[0];
  }

  // Получить список организаций
  fetchOrganizations = async () => {
    this.isLoading = true;
    try {
      // Здесь будет API вызов
      // const response = await api.getOrganizations();
      // this.organizations = response.data;
      this.error = null;
    } catch (error) {
      this.error = 'Failed to fetch organizations';
      console.error('Error fetching organizations:', error);
    } finally {
      this.isLoading = false;
    }
  };

  // Получить организацию по ID
  fetchOrganizationById = async (id: string) => {
    this.isLoading = true;
    try {
      // Здесь будет API вызов
      // const response = await api.getOrganizationById(id);
      const organization = this.organizations.find(org => org.id === id);
      if (organization) {
        this.selectedOrganization = organization;
        this.error = null;
      } else {
        this.error = 'Organization not found';
      }
    } catch (error) {
      this.error = 'Failed to fetch organization';
      console.error('Error fetching organization:', error);
    } finally {
      this.isLoading = false;
    }
  };

  

  // Обновить организацию
  updateOrganization = async (id: string, data: Partial<Organization>) => {
    console.log('OrganizationStore.updateOrganization called with:', { id, data });
    console.log('Current organizations:', this.organizations);
    console.log('Current selectedOrganization:', this.selectedOrganization);
    
    this.isLoading = true;
    console.log('setLoading(true) called, isLoading now:', this.isLoading);
    
    try {
      // Здесь будет API вызов
      // const response = await api.updateOrganization(id, data);
      const index = this.organizations.findIndex(org => org.id === id);
      console.log('Found organization at index:', index);
      
      if (index !== -1) {
        this.organizations[index] = { ...this.organizations[index], ...data };
        if (this.selectedOrganization?.id === id) {
          this.selectedOrganization = { ...this.selectedOrganization, ...data };
        }
        this.error = null;
        console.log('Organization updated successfully');
      } else {
        console.error('Organization not found with id:', id);
        throw new Error(`Organization with id ${id} not found`);
      }
    } catch (error) {
      console.error('Error in updateOrganization:', error);
      this.error = 'Failed to update organization';
      console.error('Error updating organization:', error);
      throw error; // Пробрасываем ошибку дальше
    } finally {
      console.log('Finally block - calling setLoading(false)');
      this.isLoading = false;
      console.log('setLoading(false) called, isLoading now:', this.isLoading);
    }
  };

  // Удалить организацию
  deleteOrganization = async (id: string) => {
    this.isLoading = true;
    try {
      // Здесь будет API вызов
      // await api.deleteOrganization(id);
      const organizationExists = this.organizations.some(org => org.id === id);
      if (!organizationExists) {
        throw new Error(`Organization with id ${id} not found`);
      }
      
      this.organizations = this.organizations.filter(org => org.id !== id);
      if (this.selectedOrganization?.id === id) {
        this.selectedOrganization = this.organizations[0] || null;
      }
      this.error = null;
    } catch (error) {
      this.error = 'Failed to delete organization';
      console.error('Error deleting organization:', error);
      throw error; // Пробрасываем ошибку дальше
    } finally {
      this.isLoading = false;
    }
  };

  // Добавить фото
  addPhoto = async (id: string, photo: string) => {
    try {
      // Здесь будет API вызов для загрузки фото
      // const response = await api.uploadPhoto(id, photo);
      const organization = this.organizations.find(org => org.id === id);
      if (organization) {
        organization.photos.push(photo);
        if (this.selectedOrganization?.id === id) {
          this.selectedOrganization.photos.push(photo);
        }
      }
      this.error = null;
    } catch (error) {
      this.error = 'Failed to add photo';
      console.error('Error adding photo:', error);
    }
  };

  removePhoto = async (id: string, photo: string) => {
    try {
       // Здесь будет API вызов для удаления фото
       // await api.deletePhoto(id, photo);
      const organization = this.organizations.find(org => org.id === id);
      if (organization) {
        organization.photos = organization.photos.filter(p => p !== photo);
  
        if (this.selectedOrganization?.id === id) {
          this.selectedOrganization = {
            ...this.selectedOrganization,
            photos: this.selectedOrganization.photos.filter(p => p !== photo)
          };
        }
      }
      this.error = null;
    } catch (error) {
      this.error = 'Failed to remove photo';
      console.error('Error removing photo:', error);
      throw error;
    }
  };

  // Создать новую организацию
  createOrganization = async (data: Omit<Organization, 'id'>) => {
    this.isLoading = true;
    try {
      // Здесь будет API вызов
      // const response = await api.createOrganization(data);
      const newOrganization: Organization = {
        ...data,
        id: Date.now().toString() // Временный ID
      };
      this.organizations.push(newOrganization);
      this.error = null;
      return newOrganization;
    } catch (error) {
      this.error = 'Failed to create organization';
      console.error('Error creating organization:', error);
      return null;
    } finally {
      this.isLoading = false;
    }
  };

  // Установить выбранную организацию
  setSelectedOrganization = (organization: Organization | null) => {
    this.selectedOrganization = organization;
  };

  // Установить состояние загрузки
  setLoading = (loading: boolean) => {
    this.isLoading = loading;
  };

  // Очистить ошибку
  clearError = () => {
    this.error = null;
  };

  // Геттеры
  get organizationCount(): number {
    return this.organizations.length;
  }

  get hasOrganizations(): boolean {
    return this.organizations.length > 0;
  }
}

export const organizationStore = new OrganizationStore();
