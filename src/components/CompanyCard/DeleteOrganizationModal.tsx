import { observer } from 'mobx-react';
import { organizationStore } from '../../store/OrganizationStore';
import { uiStore } from '../../store/UIStore';

interface DeleteOrganizationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const DeleteOrganizationModal: React.FC<DeleteOrganizationModalProps> = observer(({ isOpen, onClose }) => {
  const { selectedOrganization, deleteOrganization } = organizationStore;

  const handleDelete = async () => {
    if (!selectedOrganization) return;

    try {
      await deleteOrganization(selectedOrganization.id);
      uiStore.addNotification({
        type: 'success',
        message: 'Organization deleted successfully!',
        duration: 3000
      });
      onClose();
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
      uiStore.addNotification({
        type: 'error',
        message: `Failed to delete organization: ${errorMessage}`,
        duration: 5000
      });
    }
  };

  const handleClose = () => {
    onClose();
  };

  if (!isOpen || !selectedOrganization) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h3 className="modal-title">Remove the Organization?</h3>
        </div>
        <div className="">
          <h4 className="modal-subtitle">Are you sure you want to remove this Organozation?</h4>
        </div>
        <div className="modal-actions">     
            <button className="modal-actions-item" onClick={onClose}>
              <span>No</span>
            </button>
            <button type="submit" onClick={handleDelete} className="modal-actions-item modal-actions-item--active">
              <span>Yes, remove</span>
            </button>
          </div>
      </div>
    </div>
  );
});

export default DeleteOrganizationModal;
