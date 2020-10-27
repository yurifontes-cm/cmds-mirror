import React, {useState, useEffect, useRef} from 'react';
import {InlineDialog, ViewportData} from '../src/InlineDialog';
import {Calendar} from '@cmds/calendar';

const PropsControlledInlineDialogWithoutFocusableElements = () => {

    const [isDialogOpen, setDialogOpen] = useState(false);

    return (
        <div>
           <InlineDialog
               onTriggerClick={(openState) => {
                setDialogOpen(openState)
            }}
               onClose={() => {
                setDialogOpen(false);
            }}
               isDialogControlledOpen={isDialogOpen}
               id="props-controlled"
               triggerButtonSlot={
                <button
                    style={{
                    padding: '2px 8px',
                    border: '1px solid #ddd',
                    background: isDialogOpen ? '#ddd' : '#fff',
                }}>Toggle dialog</button>
               }
               offset={{
                   top: '38px',
               }}
               contentSlot={
               <div style={{padding: '2rem'}}>
                  Hokay
               </div>
            }
           />
        </div>
    )
}

const PropsControlledInlineDialogWithFocusableElements = () => {

    const [isDialogOpen, setDialogOpen] = useState(false);

    return (
        <div>
           <InlineDialog
               onTriggerClick={(openState) => {
                setDialogOpen(openState)
            }}
               onClose={() => {
                setDialogOpen(false);
            }}
               isDialogControlledOpen={isDialogOpen}
               id="props-controlled"
               triggerButtonSlot={
                <button
                    style={{
                    padding: '2px 8px',
                    border: '1px solid #ddd',
                    background: isDialogOpen ? '#ddd' : '#fff',
                }}>Toggle dialog</button>
               }
               offset={{
                   top: '38px',
               }}
               contentSlot={
               <div style={{padding: '2rem'}}>
                    Hokay
                   <input type="text" />

                   <button
                       onClick={() => {
                       setDialogOpen(false);
                    }} type="button">Close</button>
               </div>
            }
           />
        </div>
    )
}

const PropsControlledViewportTest = () => {
    const [isDialogOpen, setDialogOpen] = useState(false);
    const [dialogOffset, setDialogOffset] = useState({
        top: '38px',
        bottom: 'auto',
    });

    const viewportCheck = (viewportData: ViewportData) => {
        const {availableSpaceBottom} = viewportData;

        if (availableSpaceBottom < 0) {
            setDialogOffset({
                bottom: '38px',
                top: 'auto',
            });
        }
    }

    return (
        <div style={{paddingTop: '80vh'}}>
            <div>
            <InlineDialog
                onTriggerClick={(openState) => {
                    setDialogOpen(openState)
                }}
                onClose={() => {
                    setDialogOpen(false);
                }}
                isDialogControlledOpen={isDialogOpen}
                id="props-controlled"
                onOpenViewportCheck={viewportCheck}
                triggerButtonSlot={
                    <button
                        style={{
                        padding: '2px 8px',
                        border: '1px solid #ddd',
                        background: isDialogOpen ? '#ddd' : '#fff',
                    }}>Toggle dialog</button>
                }
                offset={dialogOffset}
                contentSlot={
                <div style={{padding: '2rem'}}>
                        Hokay
                    <input type="text" />

                    <button
                        onClick={() => {
                        setDialogOpen(false);
                        }} type="button">Close</button>
                </div>
                }
            />
            </div>
        </div>
    )
}

const BasicToggleButton = React.forwardRef((props, ref: any) => (
    <button
        ref={ref}
        {...props}
        style={{
                    padding: '2px 8px',
                    border: '1px solid #ddd',
                }}>Toggle dialog</button>
));

const UncontrolledDialog = () => {

    return (
        <div>
           <InlineDialog
               id="uncontrolled"
               triggerActiveClassName="is-active"
               triggerClassName="c-test-dialog-button"
               onTriggerClick={(openState) => {
                   console.log('open time: ', openState);
               }}
               triggerButtonSlot={
                <BasicToggleButton />
               }
               offset={{
                   top: '38px',
               }}
               contentSlot={
               <div style={{padding: '2rem'}}>
                  Hokay
               </div>
            }
           />
        </div>
    )
}


const UncontrolledDialogAutoCloseOnClick = () => {

    return (
        <div>
           <InlineDialog
               id="uncontrolled"
               triggerActiveClassName="is-active"
               triggerClassName="c-test-dialog-button"
               onTriggerClick={(openState) => {
                   console.log('open time: ', openState);
               }}
               enableCloseOnDialogClick={true}
               triggerButtonSlot={
                <BasicToggleButton />
               }
               offset={{
                   top: '38px',
               }}
               contentSlot={
               <div style={{padding: '2rem'}}>
                  Click anywhere
               </div>
            }
           />
        </div>
    )
}

const refTest = () => {
    const [isDialogOpen, setDialogOpen] = useState(false);

    const trigRef = useRef(null);

    const dialogRef = useRef(null);

    return (
        <div>
            <button
                type="button" onClick={() => {
                console.log('dialog ref height: ', dialogRef.current);
                console.log(dialogRef.current.getBoundingClientRect());
            }}>
                Console log dialog dimensions
            </button>
           <InlineDialog
               onTriggerClick={(openState) => {
                setDialogOpen(openState)
            }}
               onClose={() => {
            }}
               triggerRef={trigRef}
               ref={dialogRef}
               isDialogControlledOpen={isDialogOpen}
               id="props-controlled"
               triggerButtonSlot={
                <button
                    style={{
                    padding: '2px 8px',
                    border: '1px solid #ddd',
                    background: isDialogOpen ? '#ddd' : '#fff',
                }}>Toggle dialog</button>
               }
               offset={{
                   top: '38px',
               }}
               contentSlot={
               <div style={{padding: '2rem'}}>
                    Hokay
                   <input type="text" />

                   <button
                       onClick={() => {
                           console.log('trigRef: ', trigRef);
                           trigRef.current.focus();
                    }} type="button">Focus the trigger</button>
               </div>
            }
           />
        </div>
    )
}


const CalendarInlineDialogExample = () => {

    const [isCalendarPopupOpen, setCalendarPopupOpen] = useState(false);

    const [currentDate, setCurrentDate] = useState({
        day: 2,
        month: 2,
        year: 2020,
    })

    console.log('current date! ', currentDate);

    return (
        <InlineDialog
            onClose={() => {
                setCalendarPopupOpen(false);
            }}
            onTriggerClick={(openState) => {
                setCalendarPopupOpen(true);
            }}
            triggerButtonSlot={
                <button
                    style={{
                        backgroundColor: 'rgba(66,140,244,.25)',
                        borderRadius: '.1875rem',
                        color: '#434d5d',
                        padding: 'calc(.5rem - 1px)',
                    }}>
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        style={{
                            display: 'block',
                            width: '20px',
                            height: '20px',
                        }}
                        viewBox="0 0 24 24">
                        <defs />
                        <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
                        <path d="M16 2v4M8 2v4M3 10h18" />
                    </svg>
                </button>
            }
            offset={{
                top: '38px',
            }}
            contentSlot={
                <div>
                <Calendar
                    numberOfMonths="one" date={currentDate} onSelectDate={({day, month, year}) => {
        console.log('setting current date to: ', {day, month, year});
        setCurrentDate({day, month, year});
    }} id="yep" />
                </div>
            }
            isDialogControlledOpen={isCalendarPopupOpen}
            id="dialog-calendar"
        />
    )
}



const examples = [
    {
        name: 'Default',
        category: 'Props controlled',
        component: PropsControlledInlineDialogWithFocusableElements,
    },
    {
        name: 'w/out focusable elements',
        category: 'Props controlled',
        component: PropsControlledInlineDialogWithoutFocusableElements,
    },
    {
        name: 'Calendar',
        category: 'Calendar',
        component: CalendarInlineDialogExample,
    },
    {
        name: 'Default',
        category: 'Viewport detection',
        component: PropsControlledViewportTest,
    },
     {
        name: 'Default',
        category: 'Uncontrolled',
        component: UncontrolledDialog,
    },
    {
        name: 'Close on click',
        category: 'Uncontrolled',
        component: UncontrolledDialogAutoCloseOnClick,
    },
    {
        name: 'Focus trigger, dimensions dialog test',
        category: 'refs',
        component: refTest,
    },
];

export {examples};
