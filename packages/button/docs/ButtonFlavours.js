import React from 'react';
import {Button} from '../../button/src';
import {AddIcon} from '@cmds/icon';

import '../src/Button.scss';

const ButtonFlavours = () => (
    <div>
        <h2>Default</h2>
        <Button>Hello Button</Button>
        <h2>Primary button</h2>
        <Button appearance="primary">
            Primary button
        </Button>
        <h2>Secondary button</h2>
        <Button appearance="secondary">
            This is another button
        </Button>
        <h2>Danger button</h2>
        <Button appearance="danger">
            Adequate warning
        </Button>
        <h2>Disabled button</h2>
        <Button
            href="http://campaignmonitor.com"
            isDisabled={true}
        >
            Disabled button
        </Button>
        <h2>Button with link</h2>
        <Button
            appearance="primary"
            href="http://campaignmonitor.com"
        >
            Campaign Monitor
        </Button>
        <h2>Button with link target</h2>
        <Button
            appearance="primary"
            href="http://campaignmonitor.com"
            target="_blank"
        >
            Campaign Monitor
        </Button>
        <h2>Button with icon after text</h2>
        <Button appearance="primary">
            Hello Button
            <AddIcon />
        </Button>
    </div>
);

export {ButtonFlavours};
