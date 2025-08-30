# HistoryDates - Company Management App

## Описание

Приложение для управления информацией о компаниях с использованием React, TypeScript, MobX и SASS.

## Архитектура MobX Store

### 🏗️ Структура Store'ов

Приложение использует **модульную архитектуру** с отдельными store'ами для каждой бизнес-сущности:

#### 1. **OrganizationStore** (`src/store/OrganizationStore.ts`)
Управляет организациями (основная сущность):
- `organizations` - список организаций
- `selectedOrganization` - текущая открытая организация
- **Методы**: `fetchOrganizations()`, `fetchOrganizationById()`, `updateOrganization()`, `deleteOrganization()`, `addPhoto()`

#### 2. **ContractorStore** (`src/store/ContractorStore.ts`)
Управляет подрядчиками:
- `contractors` - список подрядчиков  
- `selectedContractor` - текущий подрядчик
- **Методы**: `fetchContractors()`, `updateContractor()`, `deleteContractor()`

#### 3. **ClientStore** (`src/store/ClientStore.ts`)
Управляет клиентами:
- `clients` - список клиентов
- `selectedClient` - текущий клиент
- **Методы**: `fetchClients()`, `updateClient()`, `deleteClient()`, `addServiceHistory()`

#### 4. **UIStore** (`src/store/UIStore.ts`)
Управляет интерфейсным состоянием:
- `modals` - состояние модальных окон
- `activeTab` - активная вкладка
- `isSidebarCollapsed` - состояние сайдбара
- `notifications` - уведомления/ошибки
- `uiLoading` - состояние загрузки UI элементов

#### 5. **RootStore** (`src/store/RootStore.ts`)
Объединяет все store'ы и предоставляет методы для управления всем приложением.

### 📊 Что отслеживается в Store'ах

**Бизнес-данные:**
- CRUD операции для каждой сущности
- Состояние загрузки и ошибки
- Выбранные элементы

**UI состояние:**
- Модальные окна (редактирование, удаление, создание)
- Активные вкладки
- Состояние сайдбара
- Уведомления и ошибки

### 🎯 Что остается локально (useState)

Состояния, которые нужны только в одном компоненте:
- Открыта/закрыта форма редактирования конкретного блока
- Временные поля ввода
- Состояние загрузки конкретной кнопки
- Сворачивание/разворачивание секций в CompanyCard

### 🔄 Реактивность

Все компоненты обернуты в `observer()`, что обеспечивает автоматическое обновление UI при изменении состояния в store'ах.

## Компоненты

### CompanyCard
Основной компонент для отображения информации об организации:
- Использует `OrganizationStore` для данных
- Использует `UIStore` для модальных окон
- Локальное состояние для сворачивания секций

## Технологии

- React 18.2.0
- TypeScript 4.9.5
- MobX 6.13.7
- mobx-react 9.1.0
- SASS
- React Scripts 5.0.1

## Установка и запуск

```bash
npm install
npm start
```

Приложение будет доступно по адресу http://localhost:3000

## Доступные скрипты

- `npm start` - запуск в режиме разработки
- `npm run build` - сборка для продакшена
- `npm test` - запуск тестов
