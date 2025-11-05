import React from 'react';

interface ToggleProps {
  isActive: boolean;
  onToggle: () => void;
  label: string;
}

const Toggle: React.FC<ToggleProps> = ({ isActive, onToggle, label }) => {
  return (
    <div className="toggle-container" onClick={onToggle}>
      <div className={`toggle-switch ${isActive ? 'active' : ''}`}>
        <div className="toggle-thumb" />
      </div>
      <span className="toggle-label">{label}</span>
    </div>
  );
};

export default Toggle;