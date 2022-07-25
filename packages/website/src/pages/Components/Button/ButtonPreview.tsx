import React, {Component} from 'react';
import {Button} from '@cmds/button';

const ButtonPreview = () => (
    <React.Fragment>
        <div style={{alignItems: 'center', display: 'flex', gap: '0.5rem'}}>
            <Button id="preview-primary" appearance="primary">
                Primary
            </Button>

            <Button id="preview-flat-primary" appearance="flat-primary">
                Flat primary
            </Button>

            <Button id="preview-secondary" appearance="secondary">
                Secondary
            </Button>

            <Button id="preview-link" appearance="link">
                Link
            </Button>

            <Button id="preview-link-secondary" appearance="link-secondary">
                Link secondary
            </Button>
            <Button id="preview-link-destructive" appearance="link-destructive">
                Link destructive
            </Button>
        </div>
    </React.Fragment>
);

export {ButtonPreview};
