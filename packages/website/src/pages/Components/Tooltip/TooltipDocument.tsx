import React, {useEffect, useState} from 'react';
import {ComponentDoc} from '../ComponentDoc';
import {TooltipPreview} from './TooltipPreview';
import {TooltipExamples} from './TooltipExamples';
import {Guideline} from '../../../components/Guideline';

const TooltipDocument = ({routeProps}: any) => {
    useEffect(() => {
        document.title = 'CMDS Website | Tooltip';
    }, []);

    return (
        <div>
            <ComponentDoc
                routeProps={routeProps}
                name="Tooltip"
                previewSlot={<TooltipPreview />}
                techSpecDescription={
                    {
                        'tooltip-popover':
                            <p>
                                The TooltipPopover can be used when more control is needed over positioning of the tooltip’s bubble.
                                It should also be used when the tooltip needs to appear based on the user’s click.
                            </p>,
                        'tooltip-controlled':
                            <p>
                                TooltipControlled suits use cases where a tooltip is click-based and needs to detect if there’s enough room above/below to show it.
                            </p>
                    }
                }
                guideSlot={
                    <Guideline title="Guidelines">
                        <p>
                            Tooltips have two types, a regular “tooltip” and an “infotip”. Tooltip content should
                            always be brief – about one sentence is a good length – but the two types have different
                            purposes.
                        </p>
                        <p>
                            Infotips should appear on hover and are used to give extra clarification for pieces of UI.
                            Examples include giving a very brief description of what an icon on a button means,
                            or a quick explanation as to why a button might be disabled.
                        </p>
                        <p>
                            Tooltips provide slightly more detailed explanations, for example, a sentence explaining
                            click rates. Tooltips should never contain links unless they are opened with a click action.
                        </p>
                    </Guideline>
                }
                exampleSlot={<TooltipExamples />}
            />
        </div>
    );
};

export {TooltipDocument};
