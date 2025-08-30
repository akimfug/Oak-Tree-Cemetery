import React from 'react';
import './Sidebar.scss';
import SidebarLeft from './SidebarLeft';
import SidebarRight from './SidebarRight';

const Sidebar: React.FC = () => {
  return (
    <aside className="sidebar">
      <SidebarLeft />
      <SidebarRight />
    </aside>
  );
};

export default Sidebar;
