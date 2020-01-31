import React from 'react';
import {InteractiveExample} from '../Content/InteractiveExample';
import {OverflowMenu, OverflowMenuItem} from '@cmds/overflow-menu';

interface ComponentProps {
    [key: string]: any;
}

const OverflowMenuExamplePreview = ({componentProps}: ComponentProps) => {
    return (
        <React.Fragment>
            <div style={{display: 'flex', justifyContent: 'center'}}>
                <OverflowMenu
                    id="overflow-menu-example"
                    {...componentProps}>
                    <OverflowMenuItem onClick={() => console.log('Duplicate')}>Duplicate</OverflowMenuItem>
                    <OverflowMenuItem onClick={() => console.log('Run a design and spam test')}>Run a design and spam test</OverflowMenuItem>
                    <OverflowMenuItem
                        isDestructiveAction={true}
                        onClick={() => console.log('Delete!')}
                    >
                        Delete
                    </OverflowMenuItem>
                </OverflowMenu>
            </div>
        </React.Fragment>
    );
}

const OverflowMenuExamples = () => (
    <InteractiveExample
        id="overflow-menu"
        hasDisclaimer={true}
        disclaimerText="* If there is not enough space for the menu to be fully visible when open in its specified position, it will open in the opposite direction."
        defaultProps={
            {
                isActive: true,
                position: 'bottom-right',
            }
        }
        attributesData={
            {
                'Menu position *': [
                    {
                        type: 'choice',
                        propName: 'position',
                        value: 'bottom-center',
                        displayName: 'Bottom center',
                    },
                    {
                        type: 'choice',
                        propName: 'position',
                        value: 'bottom-left',
                        displayName: 'Bottom left (component default)',
                    },
                    {
                        type: 'choice',
                        propName: 'position',
                        value: 'bottom-right',
                        displayName: 'Bottom right',
                    },
                    {
                        type: 'choice',
                        propName: 'position',
                        value: 'left-middle',
                        displayName: 'Left middle',
                    },
                    {
                        type: 'choice',
                        propName: 'position',
                        value: 'right-middle',
                        displayName: 'Right middle',
                    },
                    {
                        type: 'choice',
                        propName: 'position',
                        value: 'top-center',
                        displayName: 'Top center',
                    },
                    {
                        type: 'choice',
                        propName: 'position',
                        value: 'top-left',
                        displayName: 'Top right',
                    },
                ],
                'Attributes': [
                    {
                        type: 'boolean',
                        propName: 'isActive',
                        value: true,
                        displayName: 'Menu remains open',
                    },
                ]
            }
        }
        component={(componentProps) => <OverflowMenuExamplePreview {...componentProps} />}
        code=
{`// Both menus need to have a unique ID so that only one menu can be open at a time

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
</OverflowMenu>`}
    />
);

export {OverflowMenuExamples};
