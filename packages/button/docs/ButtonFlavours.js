import React from 'react';
import {Button} from '../../button/src';
import {ArrowRightIcon, CloseCircleIcon} from '../../icon/src';

const ButtonFlavours = () => (
    <React.Fragment>
        <h2 className="cmds-heading-title">Default</h2>
        <Button>Hello Button</Button>
        <h2 className="cmds-heading-title">Primary button</h2>
        <Button appearance="primary">Primary button</Button>
        <h2 className="cmds-heading-title">Secondary button</h2>
        <Button appearance="secondary">This is another button</Button>
        <h2 className="cmds-heading-title">Danger button</h2>
        <Button appearance="danger">Adequate warning</Button>
        <h2 className="cmds-heading-title">Disabled button</h2>
        <Button href="http://campaignmonitor.com"
            isDisabled={true}
        >
            Disabled button
        </Button>
        <h2 className="cmds-heading-title">Button with link</h2>
        <Button appearance="primary"
            href="http://campaignmonitor.com"
        >
            Campaign Monitor
        </Button>
        <h2 className="cmds-heading-title">Button with link target</h2>
        <Button appearance="primary"
            href="http://campaignmonitor.com"
            target="_blank"
        >
            Campaign Monitor
        </Button>
        <h2 className="cmds-heading-title">Button with icon after text</h2>
        <Button appearance="primary">
            Hello Button
            <ArrowRightIcon />
        </Button>
        <h2 className="cmds-heading-title">Button with icon only</h2>
        <Button appearance="none" isIconOnly="true">
            <CloseCircleIcon size="64" />
        </Button>
    </React.Fragment>
);

export {ButtonFlavours};
