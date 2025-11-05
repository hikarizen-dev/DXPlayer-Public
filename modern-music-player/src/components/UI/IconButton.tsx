import React from 'react';

interface IconButtonProps {
    icon: string;
    onClick: () => void;
    ariaLabel: string;
}

const IconButton: React.FC<IconButtonProps> = ({ icon, onClick, ariaLabel }) => {
    return (
        <button 
            className="icon-button" 
            onClick={onClick} 
            aria-label={ariaLabel}
        >
            <img src={icon} alt={ariaLabel} />
        </button>
    );
};

export default IconButton;