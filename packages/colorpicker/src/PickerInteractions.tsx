import React, {useRef, useMemo, useEffect} from 'react';
import {useEventCallback} from '@cm-utils/use-event-callback';
import {isTouch, getParentWindow, getRelativePosition, preventDefaultMove, isInvalid} from './colorHelpers';

export interface Interaction {
    left: number;
    top: number;
}

export interface PickerInteractionProps {
    onMove: (interaction: Interaction) => void;
    onKey: (offset: Interaction) => void;
    children: React.ReactNode;
    step?: number;
}

const PickerInteractionsBase = ({step = 0.05, onMove, onKey, ...rest}: PickerInteractionProps) => {
    const container = useRef<HTMLDivElement>(null);
    const onMoveCallback = useEventCallback<Interaction>(onMove);
    const onKeyCallback = useEventCallback<Interaction>(onKey);
    const touchId = useRef<null | number>(null);
    const hasTouch = useRef(false);

    const [handleMoveStart, handleKeyDown, toggleDocumentEvents] = useMemo(() => {
        // eslint-disable-next-line
    const handleMoveStart = ({nativeEvent}: React.MouseEvent | React.TouchEvent) => {
            const el = container.current;

            if (!el) {
                return;
            }

            // Prevent text selection
            preventDefaultMove(nativeEvent);

            if (isInvalid(nativeEvent, hasTouch.current) || !el) {
                return;
            }

            if (isTouch(nativeEvent)) {
                hasTouch.current = true;
                const changedTouches = nativeEvent.changedTouches || [];

                if (changedTouches.length) {
                    touchId.current = changedTouches[0].identifier;
                }
            }

            el.focus();
            onMoveCallback(getRelativePosition(el, nativeEvent, touchId.current));
            // eslint-disable-next-line
      toggleDocumentEvents(true);
        };

        const handleMove = (event: MouseEvent | TouchEvent) => {
            // Prevent text selection
            preventDefaultMove(event);

            // If user moves the pointer outside of the window or iframe bounds and release it there,
            // `mouseup`/`touchend` won't be fired. In order to stop the picker from following the cursor
            // after the user has moved the mouse/finger back to the document, we check `event.buttons`
            // and `event.touches`. It allows us to detect that the user is just moving his pointer
            // without pressing it down
            const isDown = isTouch(event) ? event.touches.length > 0 : event.buttons > 0;

            if (isDown && container.current) {
                onMoveCallback(getRelativePosition(container.current, event, touchId.current));
            } else {
                // eslint-disable-next-line
        toggleDocumentEvents(false);
            }
        };

        // eslint-disable-next-line
    const handleMoveEnd = () => toggleDocumentEvents(false);

        // eslint-disable-next-line
    const handleKeyDown = (event: React.KeyboardEvent) => {
            const keyCode = event.which || event.keyCode;

            // Ignore all keys except arrow ones
            if (keyCode < 37 || keyCode > 40) {
                return;
            }
            // Do not scroll page by arrow keys when document is focused on the element
            event.preventDefault();

            onKeyCallback({
                // eslint-disable-next-line
        left: keyCode === 39 ? step : keyCode === 37 ? step * -1 : 0,
                // eslint-disable-next-line
        top: keyCode === 40 ? step : keyCode === 38 ? step * -1 : 0,
            });
        };

        // eslint-disable-next-line
    function toggleDocumentEvents(state?: boolean) {
            const touch = hasTouch.current;
            const el = container.current;
            const parentWindow = getParentWindow(el);

            // Add or remove additional pointer event listeners
            const toggleEvent = state ? parentWindow.addEventListener : parentWindow.removeEventListener;

            toggleEvent(touch ? 'touchmove' : 'mousemove', handleMove);
            toggleEvent(touch ? 'touchend' : 'mouseup', handleMoveEnd);
        }

        return [handleMoveStart, handleKeyDown, toggleDocumentEvents];
    }, [onKeyCallback, onMoveCallback]);

    // Remove window event listeners before unmounting
    useEffect(() => toggleDocumentEvents, [toggleDocumentEvents]);

    return (
        <div
            {...rest}
            onTouchStart={handleMoveStart}
            onMouseDown={handleMoveStart}
            className="cmds-colorpicker__interactions"
            ref={container}
            onKeyDown={handleKeyDown}
            tabIndex={0}
            role="slider"
        />
    );
};

export const PickerInteractions = React.memo(PickerInteractionsBase);
