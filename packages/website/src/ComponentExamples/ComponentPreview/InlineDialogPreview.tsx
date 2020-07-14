import React, {Component, useState} from 'react';
import {InlineDialog} from '@cmds/inline-dialog';
import {ViewportData} from '@cmds/inline-dialog/dist/InlineDialog';

const InlineDialogPreview = () => {
    const [isDialogOpen, setDialogOpen] = useState(true);

    const [dialogOffset, setDialogOffset] = useState({
        top: '38px',
        bottom: 'auto',
    });


    return (
        <div>
           <InlineDialog
            autofocus={false}
               onTriggerClick={(openState) => {
                setDialogOpen(openState)
            }}
               onClose={() => {
                setDialogOpen(false);
            }}
            // onOpenViewportCheck={viewportCheck}
             isFocusTrapEnabled={false}
               isDialogControlledOpen={isDialogOpen}
               id="dialog-preview"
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
               </div>
            }
           />
        </div>
    );
}

export {InlineDialogPreview};
