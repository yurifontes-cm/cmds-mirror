import React, {useState, usEffect, useEffect} from 'react';
import {useSpring, animated} from 'react-spring';
import {useMeasure} from './helpers';
import {usePrevious} from '@cm-utils/use-previous';
import './Expander.css';


// check previous
const Expander = ({targetSlot, triggerSlot, isActive = false}) => {

    const [isOpen, setOpen] = useState(false);

    const previousOpen = usePrevious(isOpen);

    useEffect(() => {

        if (previousOpen !== true) {
            setOpen(isActive);

        }

        const sidebarLinkActive = document.querySelector('.cmds-docs-sidebar__link.is-active');

        if (previousOpen !== true && isActive === true && sidebarLinkActive) {

            setTimeout(() => {
                sidebarLinkActive.scrollIntoView(true);
            }, 0);
        }

    }, [isActive]);

    // @ts-ignore
    const [bind, {height: viewHeight}] = useMeasure();

    // @ts-ignore
    const {height, opacity, transform} = useSpring({
        from: {height: 0, opacity: 0, display: 'none', pointerEvents: 'none'},
        to: {
            height: isOpen ? viewHeight : 0,
            opacity: isOpen ? 1 : 0,
            display: 'block',
        },
    });

    return (
        <div className="c-expander">
            {React.cloneElement(triggerSlot, {
                onClick: () => {
                    setOpen(!isOpen);
                },
            })}
            <div className="c-expander__inner">
                <animated.div style={{opacity, height: isOpen && previousOpen === isOpen ? 'auto' : height}}>
                    <animated.div
                        style={{transform}}
                        {...bind}
                        children={React.cloneElement(targetSlot, {
                            isExpanded: isOpen,
                        })}
                    />
                </animated.div>
            </div>
        </div>
    );
};

export {Expander};
