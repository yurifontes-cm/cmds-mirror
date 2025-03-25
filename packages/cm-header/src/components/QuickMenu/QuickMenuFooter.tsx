import React from 'react';

const QuickMenuFooter = () => {
    const userPlatform = window.navigator.userAgent;

    const isWindows = userPlatform.toLowerCase().includes('windows');

    return (
        <div className="c-quick-menu-dialog__footer">
            <span aria-hidden="true" className="c-quick-menu-dialog__dialog-hint">
                <span className="c-quick-menu-dialog__hint-key">
                    {isWindows ? <span className="c-quick-menu-dialog__modifier-key">Ctrl</span> : <span>⌘</span>}
                    <span>+K</span>
                </span>
                <span className="c-quick-menu-dialog__hint-instruction"> to open search</span>
            </span>
        </div>
    );
};

export {QuickMenuFooter};
