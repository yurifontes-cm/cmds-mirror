import React, {useState, useEffect, useRef} from 'react';
import {InlineDialog, ViewportData} from '../src/InlineDialog';
import {TagIcon} from '@cmds/icon';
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

const BasicToggleButton = React.forwardRef<HTMLButtonElement>((props, ref) => (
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
                    <input />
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



export const staticExamples = [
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