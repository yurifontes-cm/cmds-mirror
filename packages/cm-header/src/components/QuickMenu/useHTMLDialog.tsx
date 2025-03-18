import React, {useEffect, useState} from 'react';

interface UseHTMLDialogProps {
    dialogRef: React.RefObject<HTMLDialogElement>;
    onCloseDialog?: () => void;
    hasClickOutside?: boolean;
}

function useHTMLDialog(props: UseHTMLDialogProps) {
    const [isDialogOpen, setDialogOpen] = useState<boolean>(false);

    const {dialogRef, onCloseDialog = () => {}, hasClickOutside = true} = props;

    const handleClose = () => {
        setDialogOpen(false);
        onCloseDialog();
    };

    useEffect(() => {
        const dialogElement = dialogRef.current;

        // if there's no dialog element, early return
        if (!dialogElement) {
            return;
        }

        // if `isDialogOpen` is not undefined, toggle the modal
        if (isDialogOpen) {
            dialogElement.showModal();
        } else {
            // otherwise close it, and call the callback
            dialogElement.close();
            onCloseDialog();
        }
    }, [isDialogOpen]);

    // Click outside behaviour
    const handleDialogClickOutside = (event: MouseEvent) => {
        const {target} = event;

        const dialogElement = dialogRef.current;

        if (dialogElement && target === dialogElement) {
            setDialogOpen(false);
            onCloseDialog();
        }
    };

    // we use before toggle here to handle 'anything' calling the dialog to make sure react keeps up with it
    const handleBeforeToggle = (event: any) => {
         const {newState, oldState} = event;

         if (newState === 'open') {
            setDialogOpen(true);
         } else {
            setDialogOpen(false);
         }
    }

    useEffect(() => {
        const dialogElement = dialogRef.current;

        if (dialogElement) {
            dialogElement.addEventListener('close', handleClose);
            dialogElement.addEventListener('beforetoggle', handleBeforeToggle);
        }

        if (dialogElement && hasClickOutside) {
            dialogElement.addEventListener('click', handleDialogClickOutside);
        }

        return () => {
            if (dialogElement) {
                dialogElement.removeEventListener('beforetoggle', handleBeforeToggle);
                dialogElement.removeEventListener('click', handleDialogClickOutside);
                dialogElement.removeEventListener('close', handleClose);
            }

        };
    }, []);

    const returnValue: [boolean, React.Dispatch<React.SetStateAction<boolean>>] = [isDialogOpen, setDialogOpen];

    return returnValue;
}

export {useHTMLDialog};
