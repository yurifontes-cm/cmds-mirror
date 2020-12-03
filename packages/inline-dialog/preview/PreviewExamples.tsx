import React, {useState, useEffect, useRef} from 'react';
import {InlineDialog, ViewportData} from '../src/InlineDialog';
import {Calendar} from '@cmds/calendar';
import {TagIcon} from '@cmds/icon';
import {Input} from '@cmds/input';
import {Button} from '@cmds/button';
import {Choice} from '@cmds/choice';
import {Spacing} from '@cmds/spacing';
import {InlineDialogButton} from '../src/InlineDialogButton';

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
               buttonSlot={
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
               buttonSlot={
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

                buttonSlot={
                    <button
                        style={{
                        padding: '2px 8px',
                        border: '1px solid #ddd',
                        background: isDialogOpen ? '#ddd' : '#fff',
                    }}>Toggle dialog</button>
                }
                offset={dialogOffset}
                onOpenViewportCheck={viewportCheck}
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
               ref={dialogRef}
               isDialogControlledOpen={isDialogOpen}
               id="props-controlled"
               buttonSlot={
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

    const [dialogOffset, setDialogOffset] = useState<any>({
        top: '50px',
        bottom: 'auto',
        right: 'auto',
        left: 'auto',
    });

	const viewportCheck = (viewportData: ViewportData) => {
        const {isOutOfBoundsTop, isOutOfBoundsBottom} = viewportData;

        if (isOutOfBoundsBottom) {

            setDialogOffset({
                bottom: '50px',
                top: 'auto',
            });
            // go up
        }

        if (isOutOfBoundsTop) {
            setDialogOffset({
                top: '50px',
                bottom: 'auto',
            });
        }


        console.log('viewportData: ', viewportData);


    }


    const [currentDate, setCurrentDate] = useState({
        day: 2,
        month: 2,
        year: 2020,
    })

    console.log('current date! ', currentDate);

    return (
        <div style={{paddingBottom: '100vh'}}>
            <div style={{marginTop: '50vh'}}>
                Offset for viewport test
            </div>
        <InlineDialog
            onClose={() => {
                setCalendarPopupOpen(false);
            }}
            onTriggerClick={(openState) => {
                setCalendarPopupOpen(openState);
            }}
            buttonSlot={
                <button>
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
                        <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
                        <path d="M16 2v4M8 2v4M3 10h18" />
                    </svg>
                </button>
            }
            offset={dialogOffset}
            onOpenViewportCheck={viewportCheck}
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
        </div>
    )
}


const UnstyledButton = () => {
    const [isDialogOpen, setDialogOpen] = useState(false);

    return (
        <div>
           <InlineDialog
               onTriggerClick={(isActive) => {
                setDialogOpen(isActive)
            }}
               onClose={() => {
                setDialogOpen(false);
            }}
               isDialogControlledOpen={isDialogOpen}
               id="props-controlled"
               buttonSlot={
                <button>
                    <span>
                        <TagIcon size="16" />
                        Toggle dialog
                    </span>
                </button>
               }
               contentSlot={
                <div style={{padding: '2rem'}}>
                    Hokay
                </div>
              }
           />
        </div>
    )
}

const InlineDialogButtonExample = () => {
    const [isDialogOpen, setDialogOpen] = useState(false);

    return (
        <div>
           <InlineDialog
               onTriggerClick={(isActive) => {
                setDialogOpen(isActive)
            }}
               onClose={() => {
                setDialogOpen(false);
            }}
               isDialogControlledOpen={isDialogOpen}
               id="props-controlled"
               buttonSlot={
                <InlineDialogButton assistiveText={`Tag selected All types`}iconSlot={<TagIcon size="16" />}>
                    All types
                </InlineDialogButton>
               }
               contentSlot={
                <div style={{padding: '2rem'}}>
                    <Input label="Your name" id="inline-dialog-input" onChange={() => {}} value="wat" />
                </div>
              }
           />
        </div>
    )
}


const InlineDialogButtonIconOnlyExample = () => {
    const [isDialogOpen, setDialogOpen] = useState(false);

    return (
        <div>
           <InlineDialog
               onTriggerClick={(isActive) => {
                setDialogOpen(isActive)
            }}
               onClose={() => {
                setDialogOpen(false);
            }}
               isDialogControlledOpen={isDialogOpen}
               id="props-controlled"
               buttonSlot={
                <InlineDialogButton assistiveText="Add a tag to this campaign" iconSlot={<TagIcon size="16" />} />
               }
               contentSlot={
                <div style={{padding: '2rem'}}>
                    <Input label="Your name" id="inline-dialog-input" onChange={() => {}} value="wat" />
                </div>
              }
           />
        </div>
    )
}


const InlineDialogButtonExampleDismissible = () => {
    const [isDialogOpen, setDialogOpen] = useState(false);

    const [isFilterActive, setFilterActive] = useState(true);

    return (
        <div style={{display: 'grid', gridTemplateColumns: '250px 250px', gridGap: '16px'}}>
            
            <button
                type="button" onClick={() => {
                setFilterActive(true);
            }}>
                Set filter active
            </button>
           <InlineDialog
               onTriggerClick={(isActive) => {
                setDialogOpen(isActive)
            }}
               onClose={() => {
                setDialogOpen(false);
            }}
               isDialogControlledOpen={isDialogOpen}
               id="props-controlled"
               buttonSlot={
                <InlineDialogButton
                    assistiveText={`Tag selected ${isFilterActive ? 'Partae' : 'Any types'}`}
                    isDismissible={isFilterActive} onDismiss={() => {
                    setFilterActive(false);
                }} iconSlot={<TagIcon size="16" />}>
                    {isFilterActive ? 'Partae' : 'Any types'}
                </InlineDialogButton>
               }
               contentSlot={
                <div style={{padding: '2rem'}}>
                    <Input label="Your name" id="inline-dialog-input" onChange={() => {}} value="wat" />
                </div>
              }
           />
        </div>
    )
}


const controls = [
    {
        name: 'Offsets',
        id: 'offset',
        type: 'union',
        values: [
            {
                name: 'Top w/viewport detect',
                id: 'top-viewport',
            },

            {
                name: 'Top',
                id: 'top',
            },

            {
                name: 'Bottom',
                id: 'bottom',
            },

            {
                name: 'Left',
                id: 'left',
            },

            {
                name: 'Right',
                id: 'right',
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        offset: 'top-viewport',
    },
}


const InteractiveExample = ({controlState: exampleState}) => {

    const [isDialogOpen, setDialogOpen] = useState(false);

    const [dialogOffset, setDialogOffset] = useState<{[key: string]: string}>({
        top: '50px',
        bottom: 'auto',
    });

    const {offset} = exampleState;

    const baseOffset: {[key: string]: {[key: string]: string}} = {
        'top-viewport': {
            top: '50px',
            bottom: 'auto',
        },
        top: {
            top: '50px',
            bottom: 'auto',
        },
        bottom: {
            top: 'auto',
            bottom: '60px',
        },
        left: {
            left: '60px',
            right: 'auto',
        },
        right: {
            right: '60px',
            left: 'auto',
        },
    };

    useEffect(() => {
        const offsetProps = baseOffset[exampleState.offset];

        setDialogOffset(offsetProps);
    }, [offset]);

    const viewportCheck = (viewportData: ViewportData) => {
        const {isOutOfBoundsBottom, isOutOfBoundsTop} = viewportData;

        if (!isOutOfBoundsBottom && !isOutOfBoundsTop) {
            return;
        }

        if (isOutOfBoundsBottom) {
            setDialogOffset({
                bottom: '50px',
                top: 'auto',
            });

            return;
        }

        if (isOutOfBoundsTop) {

            setDialogOffset({
                top: '50px',
                bottom: 'auto',
            });
            return;
        }
        
    };

    return (
        <div style={{minHeight: '200px', paddingTop: '2rem'}}>
                                <InlineDialog
                                    onTriggerClick={(openState) => {
                                        setDialogOpen(openState as any);
                                    }}
                                    onClose={() => {
                                        setDialogOpen(false);
                                    }}
                                    onOpenViewportCheck={offset === 'top-viewport' ? viewportCheck : undefined}
                                    
                                    isDialogControlledOpen={isDialogOpen}
                                    id="dialog-preview"
                                    buttonSlot={
                                        <Button id="search-filter" appearance="secondary" onClick={() => {}}>
                                            All types
                                        </Button>
                                    }
                                    offset={dialogOffset}
                                    contentSlot={
                                        <Spacing inside="base">
                                            <Choice
                                                id="lists-inline-dialog"
                                                name="recipient-type"
                                                onChange={() => {}}
                                                type="checkbox"
                                                label="Lists"
                                            />
                                            <Choice
                                                id="segments"
                                                name="lists-inline-dialog"
                                                onChange={() => {}}
                                                type="checkbox"
                                                label="Segments"
                                            />
                                            <Choice
                                                id="engagement-segments"
                                                name="lists-inline-dialog"
                                                onChange={() => {}}
                                                type="checkbox"
                                                label="Engagement segments"
                                            />
                                        </Spacing>
                                    }
                                />
                            </div>
    )
}



const examples = [
    {
        name: 'Interactive',
        component: InteractiveExample,
        category: 'Interactive',
        controlSetup,
    },
    {
        name: 'Default',
        category: 'Props controlled',
        component: PropsControlledInlineDialogWithFocusableElements,
    },
    {
        name: 'Unstyled',
        category: 'Unstyled button',
        component: UnstyledButton,
    },
    {
        name: 'Inline dialog button',
        category: 'Inline dialog button',
        component: InlineDialogButtonExample,
    },
    {
        name: 'Dismissible',
        category: 'Inline dialog button',
        component: InlineDialogButtonExampleDismissible,
    },
    {
        name: 'Icon only',
        category: 'Inline dialog button',
        component: InlineDialogButtonIconOnlyExample,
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
        name: 'Focus trigger, dimensions dialog test',
        category: 'refs',
        component: refTest,
    },
];

export {examples};
