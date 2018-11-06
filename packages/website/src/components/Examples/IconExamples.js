import React, {PureComponent} from 'react';
import {CodeBlock} from '~components/CodeBlock';
import {Button} from '@cmds/button';
import {
    AddIcon,
    ArrowRightIcon,
    ArrowDownIcon,
    CaretIcon,
    CautionIcon,
    CheckIcon,
    CloseCircleIcon,
    CloseIcon,
    DownloadIcon,
    InfoIcon,
    RemoveIcon,
    ResetIcon,
    SearchIcon,
    TickIcon
} from '@cmds/icon';


class TickIconDoc extends PureComponent {
    constructor() {
        super();
        this.state = {
            isActive: false,
        };
    }

    toggleActive = () => {
        this.setState(state => ({isActive: !state.isActive}));
    };

    render() {
        return (
            <div>
                <div className="doc-o-container">
                    <input className="c-codeblock-action"
                        id="icon-tick"
                        type="checkbox" />
                    <div className="cmds-grid cmds-grid--v-center">
                        <h3 className="doc-h3">Tick Icon</h3>
                        <div className="cmds-grid--split">
                            <label className="c-codeblock-trigger"
                                htmlFor="icon-tick">
                                ＜<span>⁄</span>＞
                            </label>
                        </div>
                    </div>
                    <div className="c-codeblock-target">
                        <CodeBlock>
                            {`import React from 'react';
import {Button} from '@cmds/button';
import {TickIcon} from '@cmds/icon';

<div>
    <div>32</div>
    <div style={{color: '#70a438'}}>
        <TickIcon isActive={this.state.isActive} size="32" />
        <div>
            <Button onClick={this.toggleActive}>Activate</Button>
        </div>
    </div>
</div>`}
                        </CodeBlock>
                    </div>
                </div>
                <div className="cmds-grid--doc">
                    <div>
                        <div>32</div>
                        <div style={{color: '#70a438'}}>
                            <TickIcon isActive={this.state.isActive}
                                size="32" />
                            <div>
                                <Button onClick={this.toggleActive}>Activate</Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }
}


const IconVarieties = () => (
    <div>
        <div className="doc-o-container">
            <input className="c-codeblock-action"
                id="icon-types"
                type="checkbox" />
            <div className="cmds-grid cmds-grid--v-center">
                <h3 className="doc-h3">Types</h3>
                <div className="cmds-grid--split">
                    <label className="c-codeblock-trigger"
                        htmlFor="icon-types">
                        ＜<span>⁄</span>＞
                    </label>
                </div>
            </div>
            <div className="c-codeblock-target">
                <CodeBlock>
                    {`import React from 'react';
import {
    AddIcon,
    ArrowRightIcon,
    ArrowDownIcon,
    CaretIcon,
    CautionIcon,
    CheckIcon,
    CloseCircleIcon,
    CloseIcon,
    DownloadIcon,
    InfoIcon,
    RemoveIcon,
    ResetIcon,
    SearchIcon
} from '@cmds/icon';

<AddIcon size="32" />
<ArrowDownIcon size="32" />
<ArrowRightIcon size="32" />
<CaretIcon size="32" />
<CautionIcon size="32" />
<CheckIcon size="32" />
<CloseCircleIcon size="32" />
<CloseIcon size="32" />
<DownloadIcon size="32" />
<InfoIcon size="32" />
<RemoveIcon size="32" />
<ResetIcon size="32" />
<SearchIcon size="32" />`}
                </CodeBlock>
            </div>
        </div>
        <div className="cmds-grid--doc">
            <div>
                <AddIcon size="32" />
                <ArrowDownIcon size="32" />
                <ArrowRightIcon size="32" />
                <CautionIcon size="32" />
                <CaretIcon size="32" />
                <CheckIcon size="32" />
                <CloseCircleIcon size="32" />
                <CloseIcon size="32" />
                <DownloadIcon size="32" />
                <InfoIcon size="32" />
                <RemoveIcon size="32" />
                <ResetIcon size="32" />
                <SearchIcon size="32" />
            </div>
        </div>
    </div>
);


const IconSizing = () => (
    <div>
        <div className="doc-o-container">
            <input className="c-codeblock-action"
                id="icon-sizing"
                type="checkbox" />
            <div className="cmds-grid cmds-grid--v-center">
                <h3 className="doc-h3">Sizing</h3>
                <div className="cmds-grid--split">
                    <label className="c-codeblock-trigger"
                        htmlFor="icon-sizing">
                        ＜<span>⁄</span>＞
                    </label>
                </div>
            </div>
            <div className="c-codeblock-target">
                <CodeBlock>
                    {`<CloseCircleIcon size="8" />
<CloseCircleIcon size="16" />
<CloseCircleIcon size="24" />
<CloseCircleIcon size="32" />
<CloseCircleIcon size="64" />`}
                </CodeBlock>
            </div>
        </div>
        <div className="cmds-grid--doc">
            <div style={{display: 'flex', justifyContent: 'space-evenly'}}>
                <div>
                    <div>8</div>
                    <div>
                        <CloseCircleIcon size="8" />
                    </div>
                </div>
                <div>
                    <div>16</div>
                    <div>
                        <CloseCircleIcon size="16" />
                    </div>
                </div>
                <div>
                    <div>24</div>
                    <div>
                        <CloseCircleIcon size="24" />
                    </div>
                </div>
                <div>
                    <div>32</div>
                    <div>
                        <CloseCircleIcon size="32" />
                    </div>
                </div>
                <div>
                    <div>64</div>
                    <div>
                        <CloseCircleIcon size="64" />
                    </div>
                </div>
            </div>
        </div>
    </div>
);

const IconExamples = () => (
    <div>
        <IconVarieties />
        <IconSizing />
        <TickIconDoc />
    </div>
);

export {IconExamples};
