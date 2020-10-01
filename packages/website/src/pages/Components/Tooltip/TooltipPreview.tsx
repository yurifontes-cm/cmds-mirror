import React, {Component} from 'react';
import {Tooltip} from '@cmds/tooltip';
import {Spacing} from '@cmds/spacing';
import {InfoIcon} from '@cmds/icon';

const TooltipPreview = () => (
    <React.Fragment>
        <Spacing below="x-large">
            <Spacing horizontal="x-large">
                <Tooltip
                    isCssControlled={false}
                    isActive={true}
                    id="example-tooltip"
                    tooltipTriggerSlot={<InfoIcon size="16" />}
                    tooltipSlot={
                        <div>
                            We’ll analyse your subject based on length and words used. We’ll then suggest if you should
                            review it or if it’s good to go.
                        </div>
                    }
                />
            </Spacing>
        </Spacing>
    </React.Fragment>
);

export {TooltipPreview};
