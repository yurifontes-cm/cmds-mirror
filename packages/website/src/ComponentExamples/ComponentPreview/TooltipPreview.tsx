import React, {Component} from 'react';
import {Tooltip} from '@cmds/tooltip';
import {Spacing} from '@cmds/spacing';
import {InfoIcon} from '@cmds/icon';

const TooltipPreview = () => (
    <React.Fragment>
        <Spacing outsideSize="x-large">
            <Spacing insideHorizontalSize="x-large">
                <Tooltip
                    cssControlled={false}
                    id="example"
                    isActive={true}
                >
                    <InfoIcon size="16" />
                    <div>We’ll analyse your subject based on length and words used. We’ll then suggest if you should review it or if it’s good to go.</div>
                </Tooltip>
            </Spacing>
        </Spacing>
    </React.Fragment>
);

export {TooltipPreview};
