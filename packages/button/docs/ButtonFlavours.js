import React from 'react';
import {Button} from '../../button/src';
import {AddIcon} from '@cmds/icon';

import '../src/Button.scss';

const ButtonFlavours = () => (
    <div>
        <Button>Hello Button</Button>
        <Button>😀 😎 👍 💯</Button>
        <Button appearance="primary">
            Hello Button
        </Button>
        <Button appearance="secondary">
            Hello Button
        </Button>
        <Button appearance="danger">
            Hello Button
        </Button>
        <Button isDisabled={true}>
            Hello Button
        </Button>
        <Button appearance="primary" href="http://campaignmonitor.com">
            Hello Button
        </Button>
        <Button appearance="primary" href="http://campaignmonitor.com"
                target="_blank">
            Hello Button
        </Button>
        <Button href="http://campaignmonitor.com"
                isDisabled={true}>
            Hello Button
        </Button>
        <Button appearance="primary" className="qa-button-hook myclass">
            Hello Button
        </Button>
        <Button appearance="primary">
            Hello Button
            <AddIcon />
        </Button>
    </div>
);

export {ButtonFlavours};
