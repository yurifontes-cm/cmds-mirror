import React, {useEffect, useState} from 'react';
import {Toast} from '@cmds/toast';

const ToastPreview = () => (
    <Toast
        id="toasty"
        onClose={() => {
            console.log('Close Toast');
        }}>
        <h3 className="cmds-toast__heading">Journey off</h3>
        <p>No new subscribers will enter the journey.</p>
        <p>Existing subscribers will continue to move through the journey steps but no emails will be sent.</p>
    </Toast>
);

export {ToastPreview};
