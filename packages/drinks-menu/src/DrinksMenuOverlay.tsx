import React from 'react';
import './DrinksMenuOverlay.scss';

interface DrinksMenuOverlayProps {
    onClose: () => void;
}
const DrinksMenuOverlay = ({onClose}: DrinksMenuOverlayProps) => {
    return <div className="cmds-drinks-menu-overlay" onClick={onClose} />;
};

export {DrinksMenuOverlay};
