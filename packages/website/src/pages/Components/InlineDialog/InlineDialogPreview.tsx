import React, {Component, useState} from 'react';
import {InlineDialog} from '@cmds/inline-dialog';
import {ViewportData} from '@cmds/inline-dialog/dist/InlineDialog';
import {Spacing} from '@cmds/spacing';
import {Button} from '@cmds/button';
import {Choice} from '@cmds/choice';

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
               id="dialog-preview"
               triggerButtonSlot={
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
                  <Choice
                      id="lists"
                      name="recipient-type"
                      onChange={() => {}}
                      type="checkbox"
                      label="Lists"
                  />
                  <Choice
                      id="segments"
                      name="recipient-type"
                      onChange={() => {}}
                      type="checkbox"
                      label="Segments"
                  />
                  <Choice
                      id="engagement-segments"
                      name="recipient-type"
                      onChange={() => {}}
                      type="checkbox"
                      label="Engagement segments"
                  />
              </Spacing>
            }
           />
        </div>
    );
}

export {InlineDialogPreview};
