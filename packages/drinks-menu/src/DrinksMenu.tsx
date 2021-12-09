import React, {useState, useRef, useEffect, useContext} from 'react';
import {DrinksMenuOverlay} from './DrinksMenuOverlay';
import classNames from 'classnames';
import './DrinksMenu.scss';

/**
 * If this is going to be able to be used as a piece of UI and not just for campaigns
 * We are going to need a way to communicate between the parents 'what panel is open' and all of the panels
 *
 * Context might be a good choice for this because cloning the children is a little brittle
 * if we clone the children we rely on the children DEFINITELY being the panel
 * with context, we can just call the context from within the panels
 */

type ActiveDrinksPanelContextProps = {
    activePanelKey: string;
    isPanelOpen: boolean;
    setPanelOpen: (openState: boolean) => void;
    setActivePanelKey: (key: string) => void;
    id: string;
}

export const ActiveDrinksPanelContext = React.createContext<ActiveDrinksPanelContextProps>({
    activePanelKey: '',
    isPanelOpen: false,
    id: '',
    setPanelOpen: (openState: boolean) => {},
    /**
     * If we need to call a panel from a button, this method can set the key.
     */
    setActivePanelKey: (key: string) => {},
});

interface DrinksMenuProps {
    /**
     * Button that opens the menu.
     */
    buttonSlot: React.ReactNode;
    /**
     * Contents of the menu.
     */
    children: React.ReactNode;
    /**
     * Hook to tell when the menu opens or closes.
     */
    onDrinksMenuChange?: (isOpen: boolean) => void;
    /**
     * Unique identifier for drinks menu.
     */
    id: string;
    /**
     * Signals if the menu is open when the component is loaded.
     */
    isOpenOnLoad?: boolean;
    /**
     * Provides a way to manage visual breaking changes.
     */
    version?: 'legacy' | 'current' | 'next';

}

const DrinksMenu = ({buttonSlot, version = 'current', children, id, isOpenOnLoad, onDrinksMenuChange = () => {}}: DrinksMenuProps) => {
    const drinksMenuTrigger = useRef<HTMLButtonElement>(null);
    // the primary panel is always active when open, the secondary panels will open on top of them

    /**
     * We need to sync the state with a ref so that the escape key handler has access to it.
     */
    const [isAssistantOpen, setAssistantOpen] = useState(false);
    const assistantOpenRef = useRef<any>(null);

    /**
     * As there could conceivably be more than one active panel
     * we need the ability to track which one is open.
     */
    const [secondaryAssistantPanelKey, setSecondaryAssistantPanelKey] = useState('');
    const assistantSecondaryPanelActiveKeyRef = useRef<any>(null);

    useEffect(() => {
        /**
         * Emit a change event any time it opens or closes, so people can do stuff
         * in response to that happening.
         */
        onDrinksMenuChange(isAssistantOpen);
        /**
         * Disable the body scrollbar while this is open so it doesn't
         * end up with double scrollbar on windows.
         */
        if (isAssistantOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'initial';
        }

        assistantOpenRef.current = isAssistantOpen;
    }, [isAssistantOpen]);

    useEffect(() => {
        assistantSecondaryPanelActiveKeyRef.current = setSecondaryAssistantPanelKey;
    }, [secondaryAssistantPanelKey]);

    const exitPanel = (event: KeyboardEvent) => {
        if (assistantOpenRef.current !== true || event.key !== 'Escape') {
            return;
        }
        const {activeElement} = document;

        // prevent escape firing it is focused on an overflow menu
        if (activeElement?.classList.contains('js-overflow-menu-trigger')) {
            return;
        }

        setSecondaryAssistantPanelKey('');
        setAssistantOpen(false);

        if (drinksMenuTrigger && drinksMenuTrigger.current) {
            // re focus the trigger
            drinksMenuTrigger.current.focus();
        }
    };

    /**
     * Problem to solve: the listener is always active, we only want it active
     * when the panel is open.
     */
    useEffect(() => {
        document.addEventListener('keydown', exitPanel);
    }, []);

    /**
     * Because of the animation we need certain elements to exist in the dom at all times
     * Then we disable them or enable them based upon whether the assistant is open
     * Overlay is like this
     *
     * We will need to manage disabling both mouse and keyboard.
     */

    /**
     * We can make the secondary panel only render to the dom when the assistant is open
     * at that point it will need to sit out of view, and not be tabbable
     */

    /**
     * We might need some kind of status to display the status of the Assistant on the button
     * that is used in the button slot, e.g. “1 issue” or “6” (in a circle for suggestions).
     */

    useEffect(() => {
        if (isOpenOnLoad) {
            setAssistantOpen(true);
            setSecondaryAssistantPanelKey('primary');

            // focus the primary panel
            const primaryPanel = document.querySelector('.js-drinks-menu-panel-primary');

            (primaryPanel as HTMLElement).focus();
        }
    }, [isOpenOnLoad]);

    return (
        <ActiveDrinksPanelContext.Provider
            value={{
                activePanelKey: secondaryAssistantPanelKey,
                isPanelOpen: isAssistantOpen,
                setPanelOpen: (openState) => {
                    setAssistantOpen(openState);
                },
                id,
                setActivePanelKey: (key) => {
                    setSecondaryAssistantPanelKey(key);

                    // doesn't currently handle if the key is undefined. That will explode.

                    if (key === '') {
                        const primaryPanel = document.querySelector('.js-drinks-menu-panel-primary');

                        (primaryPanel as HTMLElement).focus();
                        return;
                    }

                    const panel = document.querySelector(`.js-drinks-menu-panel-${key}`);

                    if (panel) {
                        (panel as HTMLElement).focus();
                    }

                },
            }}>
            <div
                className={classNames({
                    'cmds-drinks-menu': true,
                    [`cmds-drinks-menu--version-${version}`]: true,
                    'js-drinks-menu': true,
                    [`qa-drinks-menu-${id}`]: id,
                    [`js-drinks-menu-${id}`]: id,
                    'is-open': isAssistantOpen,
                })}>
                <div>
                    {React.cloneElement(buttonSlot as React.ReactElement, {
                        type: 'button',
                        ref: drinksMenuTrigger,
                        onBlur: () => {
                            // document.documentElement.focus();
                        },
                        onClick: () => {
                            setAssistantOpen(true);

                            /**
                             * Focus the primary panel.
                             * This solution is temporary while we work out the structure.
                             * But probably this should point at a panel ref
                             */

                            const primaryPanel = document.querySelector('.js-drinks-menu-panel-primary');

                            (primaryPanel as HTMLElement).focus();
                            // focus the primary panel
                        },
                    })}
                </div>
                <DrinksMenuOverlay
                    onClose={() => {
                        setAssistantOpen(false);
                        setSecondaryAssistantPanelKey('');
                    }}
                />
                {children}
            </div>
        </ActiveDrinksPanelContext.Provider>
    );
};

export {DrinksMenu};
