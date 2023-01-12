import React, {Component, useState} from 'react';
import {InlineDialog} from '@cmds/inline-dialog';
import {ViewportData} from '@cmds/inline-dialog/dist/InlineDialog';
import {Spacing} from '@cmds/spacing';
import {Button} from '@cmds/button';
import {Checkbox} from '@cmds/checkbox';

const InlineDialogPreview = () => {
    const [isDialogOpen, setDialogOpen] = useState(true);

    const [dialogOffset, setDialogOffset] = useState({
        top: '50px',
        bottom: 'auto',
    });


    return (
        <div>
           <InlineDialog
            autofocus={false}
               onTriggerClick={(openState) => {
                setDialogOpen(openState as any)
            }}
               onClose={() => {
                setDialogOpen(false);
            }}
            // onOpenViewportCheck={viewportCheck}
             isFocusTrapEnabled={false}
               isDialogControlledOpen={isDialogOpen}
               id="preview-inline-dialog"
               buttonSlot={
                <Button
                    id="search-filter"
                    appearance="secondary"
                    onClick={() => {}}
                >
                  All types
                </Button>
               }
               offset={dialogOffset}
               contentSlot={
               <Spacing inside="base">
                  <Checkbox
                      id="lists"
                      name="recipient-type"
                      onChange={() => {}}
                      label="Lists"
                  />
                  <Checkbox
                      id="segments"
                      name="recipient-type"
                      onChange={() => {}}
                      label="Segments"
                  />
                  <Checkbox
                      id="engagement-segments"
                      name="recipient-type"
                      onChange={() => {}}
                      label="Engagement segments"
                  />
              </Spacing>
            }
           />
        </div>
    );
}

export {InlineDialogPreview};
