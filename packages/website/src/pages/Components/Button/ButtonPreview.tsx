import React, {Component} from 'react';
import {Button} from '@cmds/button';

const ButtonPreview = () => (
    <React.Fragment>
        <div style={{display: 'flex', gap: '0.5rem'}}>
        <Button
            id="send-test-campaign"
        >
            Primary
        </Button>

        <Button
            id="secondary"
            appearance="secondary"
        >
            Secondary
        </Button>

        <Button
            id="secondary"
            appearance="link"
        >
            link
        </Button>

        <Button
            id="secondary"
            appearance="link-secondary"
        >
            link secondary
        </Button>
        <Button
            id="secondary"
            appearance="link-destructive"
        >
            link destructive
        </Button>
        </div>
    </React.Fragment>
);

export {ButtonPreview};
