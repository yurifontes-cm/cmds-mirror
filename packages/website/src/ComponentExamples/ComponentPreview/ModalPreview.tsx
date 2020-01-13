import React from 'react';
import {Modal} from '@cmds/modal';

const actions = [
    {appearance: 'primary', text: 'Take me back'},
    {appearance: 'link', text: 'skip'},
];

const ModalPreview = () => (
    <Modal
        id="extended"
        actions={actions}
        isFocusLockDisabled={true}
        heading="Are you sure you want to skip?"
        width="666">
        <p>
            Completing these actions will help you to get a good start, and get the
            most out of Campaign Monitor.
        </p>
    </Modal>
);

export {ModalPreview};
