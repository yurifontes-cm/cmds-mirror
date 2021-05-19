import React from 'react';
import {CloseIcon} from '@cmds/icon';
import {Tooltip} from '@cmds/tooltip';

interface CloseButtonProps {
    closeButtonTooltipText?: string;
    setActivePanelKey: (key: string) => void;
    setPanelOpen: (state: boolean) => void;
}

const DrinksMenuCloseButton = ({closeButtonTooltipText = '', setActivePanelKey, setPanelOpen}: CloseButtonProps) => {
    const isCloseButtonTooltip = closeButtonTooltipText !== '';

    const CloseButton = () => {
        return (
            <button
                type="button"
                aria-label="Close panel"
                className="cmds-drinks-menu-panel__control-button qa-drinks-menu-close-button"
                onClick={() => {
                    setActivePanelKey('');
                    setPanelOpen(false);

                    // SELECT the trigger (probably should do this as a ref)
                    const triggerButton = document.querySelector('.js-drinks-menu button');

                    // FOCUS the trigger
                    if (triggerButton) {
                        (triggerButton as HTMLButtonElement).focus();
                    }
                }}>
                <CloseIcon size="base" />
            </button>
        );
    };

    if (isCloseButtonTooltip) {
        return (
            <Tooltip
                id="drinks-menu-close-button-tooltip"
                type="infotip"
                width="auto"
                tooltipTriggerSlot={<CloseButton />}
                tooltipSlot={closeButtonTooltipText}
            />
        );
    }

    return <CloseButton />;
};

export {DrinksMenuCloseButton};
