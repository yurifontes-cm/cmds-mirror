import React, {useState, useEffect, useRef} from 'react';
import {InlineDialog, ViewportData} from '../src/InlineDialog';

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
