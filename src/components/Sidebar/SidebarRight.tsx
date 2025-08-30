import React from 'react';
import Icon from '../ui/Icon/Icon';

const SidebarRight: React.FC = () => {
  return (
    <div className="sidebar__right">
      <div className="sidebar__header">
        <div className="sidebar__logo">
          <div className="sidebar__logo-text">
            <div className="sidebar__title">Oak Tree Cemetery</div>
            <div className="sidebar__subtitle">Process Manager</div>
          </div>
        </div>
      </div>

      <nav className="sidebar__nav">
        <div className="sidebar__nav-item sidebar__nav-item--active">
          <Icon className="sidebar__nav-item_icon" name="Company" size="medium" />
          <span>Organizations</span>
        </div>
        <div className="sidebar__nav-item">
          <Icon className="sidebar__nav-item_icon" name="Contractor" size="medium" />
          <span>Contractors</span>
        </div>
        <div className="sidebar__nav-item">
          <Icon className="sidebar__nav-item_icon" name="Account" size="medium" />
          <span>Clients</span>
        </div>
      </nav>

      <div className="sidebar__footer">All Funeral Services © 2015-2025</div>
    </div>
  );
};

export default SidebarRight;


