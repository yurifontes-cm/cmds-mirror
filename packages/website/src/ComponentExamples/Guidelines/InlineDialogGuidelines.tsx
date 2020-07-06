import React from 'react';
import {Spacing} from '@cmds/spacing';

const InlineDialogGuidelines = (data) => {
    return (
        <Spacing between="base">
            <p>
                This component is for any form of trigger loading a popup-style dialog, it follows a modal-style
                behaviour pattern for keyboard and focus logic and provides ability to detect viewport collision. This
                differs from `OverflowMenu` where that is intended for a list of items and has Aria `MenuButton`
                keyboard patterns. The `InlineDialog` could have anything in its contents and anything as its trigger.
            </p>
        </Spacing>
    );
};

export {InlineDialogGuidelines};
