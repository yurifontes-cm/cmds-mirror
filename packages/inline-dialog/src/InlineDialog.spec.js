
import React, {useState} from 'react';
import {InlineDialog} from './index';

// it should open the modal when you click on it
// it should close the modal when you hit escape and you have the modal focused
// tab/shift tab shouldn't let you leave the modal
// clicking the button when its open, should close it



const PropsControlledInlineDialogWithFocusableElements = ({
    onTriggerClick = () => {},
    onClose = () => {},
    onKeyDown = () => {},
}) => {

    const [isDialogOpen, setDialogOpen] = useState(false);

    return (
        <div>
           <InlineDialog
               onTriggerClick={(openState) => {
                setDialogOpen(openState);
                onTriggerClick(openState);
            }}
               onClose={() => {
                setDialogOpen(false);
                onClose();
            }}
               onKeyDown={(event) => {
                onKeyDown(event);
            }}
               isDialogControlledOpen={isDialogOpen}
               id="props-controlled"
               triggerButtonSlot={
                <button
                    className="qa-trigger-button"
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
               <div className="qa-content" style={{padding: '2rem'}}>
                  Hokay

                  <input type="text" />

                  <button type="button" className="qa-close-button">Close me</button>
               </div>
            }
           />
        </div>
    )
}


describe('InlineDialog', () => {


    it('should work', () => {
        expect(true).toBe(true);
    })
});
