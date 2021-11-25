import React, {useEffect, useState} from 'react';
import {Snackbar} from '@cmds/snackbar';
import {WarningIcon} from '@cmds/icon';

export const SnackbarPreview = () => (
    <div className="cmds-g-layout-horizontal-center">
        <Snackbar
            id="example"
            iconSlot={<WarningIcon />}
            action={{
                onClick: () => {},
                buttonText: 'Retry',
            }}
        >
            An error occurred while saving changes
        </Snackbar>
    </div>
);

