import React, {PureComponent} from 'react';
import {CodeBlockExample} from '~components/CodeBlock';
import {Button} from '@cmds/button';
import {Spacing} from '@cmds/spacing';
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
            <React.Fragment>
                <CodeBlockExample
                    codeString={`import React from 'react';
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
                    id="icon-tick"
                    title="Tick icon"
                >
                    <div>32</div>
                    <div style={{color: '#70a438'}}>
                        <TickIcon isActive={this.state.isActive}
                            size="32" />
                        <div>
                            <Button onClick={this.toggleActive}>Toggle</Button>
                        </div>
                    </div>
                    <Spacing type="inside-vertical">Click the “Toggle” button to toggle the animated tick icon.</Spacing>
                </CodeBlockExample>
            </React.Fragment>
        );
    }
}


const IconVarieties = () => (
    <React.Fragment>
        <CodeBlockExample
            codeString={`import React from 'react';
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
            id="icon-types"
            title="Types"
        >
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
        </CodeBlockExample>
    </React.Fragment>
);


const IconSizing = () => (
    <React.Fragment>
        <CodeBlockExample
            codeString={`<CloseCircleIcon size="8" />
<CloseCircleIcon size="16" />
<CloseCircleIcon size="24" />
<CloseCircleIcon size="32" />
<CloseCircleIcon size="64" />`}
            id="icon-sizing"
            title="Sizing"
        >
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
        </CodeBlockExample>
    </React.Fragment>
);

const IconExamples = () => (
    <React.Fragment>
        <IconVarieties />
        <IconSizing />
        <TickIconDoc />
    </React.Fragment>
);

export {IconExamples};
