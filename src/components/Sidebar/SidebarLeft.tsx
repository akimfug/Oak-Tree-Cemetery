import React from 'react';
import Icon from '../ui/Icon/Icon';

const SidebarLeft: React.FC = () => {
  return (
    <div className="sidebar__left">
      <div className="sidebar__left-top">
        <div className="sidebar__left-logo">
          <Icon name="Oak tree logo" size="large" />
        </div>
      </div>
      <div className="sidebar__left-middle">
        <div className="sidebar__left-icon sidebar__left-icon_active">
          <Icon name="company" size="medium" />
        </div>
        <div className="sidebar__left-icon">
          <Icon name="search" size="medium" />
        </div>
        
      </div>
      <div className="sidebar__left-bottom">
        <div className="sidebar__left-icon">
          <Icon name="settings" size="medium" />
        </div>
        <div className="sidebar__left-icon">
          <Icon name="signOut" size="medium" />
        </div>
      </div>
    </div>
  );
};

export default SidebarLeft;


