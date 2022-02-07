import React, {Component} from 'react';
import {Spacing} from '../../../components/Spacing';
import {Tooltip} from '@cmds/tooltip';
import {InfoIcon} from '@cmds/icon';

const TooltipPreview = () => (
    <React.Fragment>
        <Spacing below="64">
            <Spacing horizontal="64">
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
