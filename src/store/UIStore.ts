import { makeAutoObservable } from 'mobx';

export interface Notification {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  duration?: number;
}

export interface ModalState {
  isOpen: boolean;
  type: 'edit' | 'delete' | 'create' | 'photo' | null;
  entityId?: string;
  entityType?: 'organization' | 'contractor' | 'client';
}

class UIStore {
  // Состояние модальных окон
  modals: Record<string, ModalState> = {
    editModal: { isOpen: false, type: null },
    deleteModal: { isOpen: false, type: null },
    createModal: { isOpen: false, type: null },
    photoModal: { isOpen: false, type: null }
  };

  // Активная вкладка
  activeTab: 'organizations' | 'contractors' | 'clients' = 'organizations';

  // Состояние сайдбара
  isSidebarCollapsed = false;

  // Уведомления
  notifications: Notification[] = [];

  // Состояние загрузки для UI элементов
  uiLoading: Record<string, boolean> = {};

  constructor() {
    makeAutoObservable(this);
  }

  // Управление модальными окнами
  openModal(modalKey: string, type: ModalState['type'], entityId?: string, entityType?: ModalState['entityType']) {
    this.modals[modalKey] = {
      isOpen: true,
      type,
      entityId,
      entityType
    };
  }

  closeModal(modalKey: string) {
    this.modals[modalKey] = {
      ...this.modals[modalKey],
      isOpen: false,
      type: null,
      entityId: undefined,
      entityType: undefined
    };
  }

  // Управление вкладками
  setActiveTab(tab: 'organizations' | 'contractors' | 'clients') {
    this.activeTab = tab;
  }

  // Управление сайдбаром
  toggleSidebar() {
    this.isSidebarCollapsed = !this.isSidebarCollapsed;
  }

  setSidebarCollapsed(collapsed: boolean) {
    this.isSidebarCollapsed = collapsed;
  }

  // Управление уведомлениями
  addNotification(notification: Omit<Notification, 'id'>) {
    const id = Date.now().toString();
    const newNotification: Notification = {
      ...notification,
      id,
      duration: notification.duration || 5000
    };

    this.notifications.push(newNotification);

    // Автоматически удаляем уведомление через указанное время
    if (newNotification.duration && newNotification.duration > 0) {
      setTimeout(() => {
        this.removeNotification(id);
      }, newNotification.duration);
    }
  }

  removeNotification = (id: string) => {
    this.notifications = this.notifications.filter(n => n.id !== id);
  };

  clearNotifications = () => {
    this.notifications = [];
  }

  // Управление состоянием загрузки UI элементов
  setUILoading = (key: string, loading: boolean) => {
    this.uiLoading[key] = loading;
  }

  // Геттеры
  get isAnyModalOpen(): boolean {
    return Object.values(this.modals).some(modal => modal.isOpen);
  }

  get openModalType(): ModalState['type'] {
    const openModal = Object.values(this.modals).find(modal => modal.isOpen);
    return openModal?.type || null;
  }

  get notificationCount(): number {
    return this.notifications.length;
  }

  get hasErrors(): boolean {
    return this.notifications.some(n => n.type === 'error');
  }

  get hasWarnings(): boolean {
    return this.notifications.some(n => n.type === 'warning');
  }

  get isAnyUILoading(): boolean {
    return Object.values(this.uiLoading).some(loading => loading);
  }
}

export const uiStore = new UIStore();
