import React, { useState, useEffect } from 'react';
import { observer } from 'mobx-react';
import { organizationStore } from '../../store/OrganizationStore';
import { uiStore } from '../../store/UIStore';
import Button from '../ui/Button/Button';
import './EditOrganizationModal.scss';

interface EditOrganizationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const EditOrganizationModal: React.FC<EditOrganizationModalProps> = observer(({ isOpen, onClose }) => {
  const { selectedOrganization, updateOrganization, isLoading } = organizationStore;

  const [organizationName, setOrganizationName] = useState('');

  useEffect(() => {
    if (isOpen && selectedOrganization) {
      setOrganizationName(selectedOrganization.name);
    }
  }, [isOpen, selectedOrganization]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedOrganization || !organizationName.trim()) {
      console.log('Validation failed - missing data');
      uiStore.addNotification({ type: 'error', message: 'Organization name cannot be empty.' });
      return;
    }

    console.log('About to call updateOrganization with:', {
      id: selectedOrganization.id,
      data: { name: organizationName }
    });

    try {
      await updateOrganization(selectedOrganization.id, { name: organizationName });
      console.log('updateOrganization completed successfully');
      uiStore.addNotification({ type: 'success', message: 'Organization name updated successfully!' });
      onClose();
    } catch (error) {
      console.error('Error in handleSubmit:', error);
      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
      uiStore.addNotification({ type: 'error', message: `Failed to update organization name: ${errorMessage}` });
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h3 className="modal-title">Specify the Organization's name</h3>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="form-group">
              <input
                type="text"
                id="organizationName"
                className="form-control"
                value={organizationName}
                onChange={(e) => setOrganizationName(e.target.value)}
                placeholder="Organization Name"
                required
              />
            </div>
          </div>
          <div className="modal-actions">     
            <button className="modal-actions-item" onClick={onClose}>
              <span>Cancel</span>
            </button>
            <button type="submit" className="modal-actions-item modal-actions-item--active">
              <span>Save Changes</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
});

export default EditOrganizationModal;
