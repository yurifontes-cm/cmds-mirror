import React from 'react';
import {OverflowMenu, OverflowMenuItem} from '@cmds/overflow-menu';
import {Button} from '@cmds/button';
import {OverflowIcon} from '@cmds/icon';
import {Codeblock} from '@cmds/codeblock';

const OverflowMenuExamples = () => (
    <React.Fragment>
        <p>Click on the overflow icons to show the OverflowMenu.</p>
        <div className="cmds-grid">
            <div className="cmds-grid-3">
                <OverflowMenu id="campaigns" position="bottom-right">
                    <OverflowMenuItem onClick={() => console.log('Duplicate')}>Duplicate</OverflowMenuItem>
                    <OverflowMenuItem onClick={() => console.log('Run a design and spam test')}>Run a design and spam test</OverflowMenuItem>
                    <OverflowMenuItem
                        isDestructiveAction={true}
                        onClick={() => console.log('Delete!')}
                    >
                        Delete
                    </OverflowMenuItem>
                </OverflowMenu>
                <p className="doc-small-text">bottom-right position</p>
            </div>
            <div className="cmds-grid-3">
                <OverflowMenu id="links">
                    <OverflowMenuItem href="https://campaignmonitor.com/">Campaign Monitor</OverflowMenuItem>
                    <OverflowMenuItem href="https://cmds.campmon.com/">CMDS docs</OverflowMenuItem>
                    <OverflowMenuItem href="https://git.campmon.com/CMDS/cmds/">CMDS GitHub</OverflowMenuItem>
                    <OverflowMenuItem href="https://cssguide.campmon.com/">CSS Guide</OverflowMenuItem>
                </OverflowMenu>
                <p className="doc-small-text">bottom-left position (default)</p>
            </div>
        </div>
        <Codeblock>
{`/* Both menus need to have a unique ID so that only one menu can be open at a time */

<OverflowMenu id="campaigns" position="bottom-right">
    <OverflowMenuItem onClick={() => console.log('Duplicate')}>Duplicate</OverflowMenuItem>
    <OverflowMenuItem onClick={() => console.log('Run a design and spam test')}>Run a design and spam test</OverflowMenuItem>
    <OverflowMenuItem
        isDestructiveAction={true}
        onClick={() => console.log('Delete!')}
    >
        Delete
    </OverflowMenuItem>
</OverflowMenu>

<OverflowMenu id="links">
    <OverflowMenuItem href="https://campaignmonitor.com/">Campaign Monitor</OverflowMenuItem>
    <OverflowMenuItem href="https://cmds.campmon.com/">CMDS docs</OverflowMenuItem>
    <OverflowMenuItem href="https://git.campmon.com/CMDS/cmds/">CMDS GitHub</OverflowMenuItem>
    <OverflowMenuItem href="https://cssguide.campmon.com/">CSS Guide</OverflowMenuItem>
</OverflowMenu>
`}
        </Codeblock>
    </React.Fragment>
);

export {OverflowMenuExamples};
