import React, { useState } from 'react';
import { observer } from 'mobx-react';
import './CompanyCard.scss';
import Button from '../ui/Button/Button';
import Icon from '../ui/Icon/Icon';
import { organizationStore } from '../../store/OrganizationStore';
import EditOrganizationModal from './EditOrganizationModal';
import DeleteOrganizationModal from './DeleteOrganizationModal';

const CompanyCard: React.FC = observer(() => {
  const { selectedOrganization, removePhoto, isLoading, error } = organizationStore;

  // Локальное состояние для модальных окон
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  // Если нет выбранной организации, показываем заглушку
  if (!selectedOrganization) {
    return (
      <div className="company-card">
        <div className="company-card__header">
          <h1 className="company-card__title">No organization selected</h1>
        </div>
      </div>
    );
  }

  const handleEditOrganization = () => {
    setIsEditModalOpen(true);
  };

  const handleDeleteOrganization = () => {
    setIsDeleteModalOpen(true);
  };

  const handleDeletePhoto = () => {
    setIsDeleteModalOpen(true);
  };

  const handleToggleSection = (section: 'isCompanyDetailsExpanded' | 'isContactsExpanded' | 'isPhotosExpanded') => {
    // Используем локальное состояние для секций
    // Это пример того, что должно остаться в useState
  };

  if (isLoading) {
    return (
      <div className="company-card">
        <div className="company-card__header">
          <h1 className="company-card__title">Loading...</h1>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="company-card">
        <div className="company-card__header">
          <h1 className="company-card__title">Error: {error}</h1>
        </div>
      </div>
    );
  }

  return (
    <div className="company-card">
      <div className="company-card__header">
        <Icon 
          name="Chevron" 
          className="company-card__chevron-icon" 
          size="medium" 
          onClick={() => handleToggleSection('isCompanyDetailsExpanded')}
        />
        <h1 className="company-card__title">{selectedOrganization.name}</h1>
        <div className="company-card__actions">
          <Icon 
            name="edit" 
            className="company-card__actions_icon" 
            size="medium" 
            onClick={handleEditOrganization}
          />
          <Icon 
            name="trash" 
            className="company-card__actions_icon company-card__actions_icon_trash" 
            size="medium" 
            onClick={handleDeleteOrganization}
          />
        </div>
      </div>
      
      <div className="company-card__content">
        <div className="company-card__section company-card__section--card">
          <div className="company-card__section-header">
            <h2 className="company-card__section-title">Company Details</h2>
            <Button className="company-card__section_button" variant="flattened" size="small">
              <Icon name="edit" className="company-card__section_icon" size="small" />
              Edit
            </Button>
          </div>
          
          <div className="company-card__details">
            <div className="company-card__detail-row">
              <span className="company-card__detail-label">Agreement:</span>
              <span className="company-card__detail-value">{selectedOrganization.agreement}</span>
            </div>
            <div className="company-card__detail-row">
              <span className="company-card__detail-label">Business entity:</span>
              <span className="company-card__detail-value">{selectedOrganization.businessEntity}</span>
            </div>
            <div className="company-card__detail-row">
              <span className="company-card__detail-label">Company type:</span>
              <span className="company-card__detail-value">{selectedOrganization.companyType}</span>
            </div>
          </div>
        </div>
        
        <div className="company-card__section company-card__section--card">
          <div className="company-card__section-header">
            <h2 className="company-card__section-title">Contacts</h2>
            <Button className="company-card__section_button" variant="flattened" size="small">
              <Icon name="edit" className="company-card__section_icon" size="small" />
              Edit
            </Button>
          </div>
          
          <div className="company-card__details">
            <div className="company-card__detail-row">
              <span className="company-card__detail-label">Responsible person:</span>
              <span className="company-card__detail-value">{selectedOrganization.responsiblePerson}</span>
            </div>
            <div className="company-card__detail-row">
              <span className="company-card__detail-label">Phone number:</span>
              <span className="company-card__detail-value">{selectedOrganization.phoneNumber}</span>
            </div>
            <div className="company-card__detail-row">
              <span className="company-card__detail-label">E-mail:</span>
              <span className="company-card__detail-value">{selectedOrganization.email}</span>
            </div>
          </div>
        </div>
        
        <div className="company-card__section company-card__section--card">
          <div className="company-card__section-header">
            <h2 className="company-card__section-title">Photos</h2>
            <Button className="company-card__section_button" variant="flattened" size="small">
              <Icon name="Add Photo" className="company-card__section_icon" size="small" />
              Add
            </Button>
          </div>
          
          <div className="company-card__photos">
            {selectedOrganization.photos.length > 0 ? (
              selectedOrganization.photos.map((photo, index) => (
                <div key={index} className='company-card__photo'>
                  <Icon 
                    name="trash" 
                    className="company-card__photo_trash" 
                    size="medium" 
                    onClick={() => removePhoto(selectedOrganization.id, photo)}
                  />
                  <img className="company-card__img" src={'images/' + photo} alt={`${index + 1}`} />
                </div>
              ))
            ) : (
              <div className="company-card__photo">
                <Icon name="image" size="large" />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Модальные окна */}
      <EditOrganizationModal 
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
      />
      
      <DeleteOrganizationModal 
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
      />
    </div>
  );
});

export default CompanyCard;
