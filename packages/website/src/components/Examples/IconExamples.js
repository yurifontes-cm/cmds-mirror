import React, {PureComponent} from 'react';
import {CodeBlock, CodeBlockExample} from '~components/CodeBlock';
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
                <Spacing type="inside-vertical">
                    <Spacing type="children">
                        <h3 className="doc-h3">Animated tick icon</h3>
                        <p>Click the “Toggle” button to toggle the animated tick icon next to the Button.</p>
                        <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h cmds-grid--v-center">
                            <div className="cmds-grid__item">
                                <Button onClick={this.toggleActive}>Toggle</Button>
                            </div>
                            <div className="cmds-grid__item">
                                <div style={{color: '#70a438', display: 'flex'}}>
                                    <TickIcon isActive={this.state.isActive}
                                        size="32" />
                                </div>
                            </div>
                        </div>
                        <CodeBlock>
{`import React from 'react';
import {Button} from '@cmds/button';
import {TickIcon} from '@cmds/icon';

<div>
    <div style={{color: '#70a438'}}>
        <TickIcon isActive={this.state.isActive} size="32" />
        <div>
            <Button onClick={this.toggleActive}>Activate</Button>
        </div>
    </div>
</div>`}
                        </CodeBlock>
                    </Spacing>
                </Spacing>
            </React.Fragment>
        );
    }
}


const IconVarieties = () => (
    <React.Fragment>
        <Spacing type="inside-vertical">
            <Spacing type="children" size="large">
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-v-x-large cmds-grid--gutter-h-large">
                    <div className="cmds-grid__item cmds-grid-3" style={{textAlign: 'center'}}>
                        <Spacing type="children" size="small">
                            <AddIcon size="32" />
                            <p className="doc-small-text">AddIcon</p>
                        </Spacing>
                    </div>
                    <div className="cmds-grid__item cmds-grid-3" style={{textAlign: 'center'}}>
                        <Spacing type="children" size="small">
                            <ArrowDownIcon size="32" />
                            <p className="doc-small-text">ArrowDownIcon</p>
                        </Spacing>
                    </div>
                    <div className="cmds-grid__item cmds-grid-3" style={{textAlign: 'center'}}>
                        <Spacing type="children" size="small">
                            <ArrowRightIcon size="32" />
                            <p className="doc-small-text">ArrowRightIcon</p>
                        </Spacing>
                    </div>
                    <div className="cmds-grid__item cmds-grid-3" style={{textAlign: 'center'}}>
                        <Spacing type="children" size="small">
                            <CautionIcon size="32" />
                            <p className="doc-small-text">CautionIcon</p>
                        </Spacing>
                    </div>
                    <div className="cmds-grid__item cmds-grid-3" style={{textAlign: 'center'}}>
                        <Spacing type="children" size="small">
                            <CaretIcon size="32" />
                            <p className="doc-small-text">CaretIcon</p>
                        </Spacing>
                    </div>
                    <div className="cmds-grid__item cmds-grid-3" style={{textAlign: 'center'}}>
                        <Spacing type="children" size="small">
                            <CheckIcon size="32" />
                            <p className="doc-small-text">CheckIcon</p>
                        </Spacing>
                    </div>
                    <div className="cmds-grid__item cmds-grid-3" style={{textAlign: 'center'}}>
                        <Spacing type="children" size="small">
                            <CloseCircleIcon size="32" />
                            <p className="doc-small-text">CloseCircleIcon</p>
                        </Spacing>
                    </div>
                    <div className="cmds-grid__item cmds-grid-3" style={{textAlign: 'center'}}>
                        <Spacing type="children" size="small">
                            <CloseIcon size="32" />
                            <p className="doc-small-text">CloseIcon</p>
                        </Spacing>
                    </div>
                    <div className="cmds-grid__item cmds-grid-3" style={{textAlign: 'center'}}>
                        <Spacing type="children" size="small">
                            <DownloadIcon size="32" />
                            <p className="doc-small-text">DownloadIcon</p>
                        </Spacing>
                    </div>
                    <div className="cmds-grid__item cmds-grid-3" style={{textAlign: 'center'}}>
                        <Spacing type="children" size="small">
                            <InfoIcon size="32" />
                            <p className="doc-small-text">InfoIcon</p>
                        </Spacing>
                    </div>
                    <div className="cmds-grid__item cmds-grid-3" style={{textAlign: 'center'}}>
                        <Spacing type="children" size="small">
                            <RemoveIcon size="32" />
                            <p className="doc-small-text">RemoveIcon</p>
                        </Spacing>
                    </div>
                    <div className="cmds-grid__item cmds-grid-3" style={{textAlign: 'center'}}>
                        <Spacing type="children" size="small">
                            <ResetIcon size="32" />
                            <p className="doc-small-text">ResetIcon</p>
                        </Spacing>
                    </div>
                    <div className="cmds-grid__item cmds-grid-3" style={{textAlign: 'center'}}>
                        <Spacing type="children" size="small">
                            <SearchIcon size="32" />
                            <p className="doc-small-text">SearchIcon</p>
                        </Spacing>
                    </div>
                    <div className="cmds-grid__item cmds-grid-3" style={{textAlign: 'center'}}>
                        <Spacing type="children" size="small">
                            <TickIcon isActive={true} size="32" />
                            <p className="doc-small-text">TickIcon</p>
                        </Spacing>
                    </div>
                </div>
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
<SearchIcon size="32" />
<TickIcon isActive={true} size="32" />`}
                </CodeBlock>
            </Spacing>
        </Spacing>
    </React.Fragment>
);


const IconSizing = () => (
    <React.Fragment>
        <h3 className="doc-h3">Icon size</h3>
        <div className="cmds-grid">
            <div className="cmds-grid-3" style={{textAlign: 'center'}}>
                <div style={{alignItems: 'center', display: 'flex', justifyContent: 'center', minHeight: '5rem'}}>
                    <CloseCircleIcon size="8" />
                </div>
                <p className="doc-small-text">8</p>
            </div>
            <div className="cmds-grid-3" style={{textAlign: 'center'}}>
                <div style={{alignItems: 'center', display: 'flex', justifyContent: 'center', minHeight: '5rem'}}>
                    <CloseCircleIcon size="16" />
                </div>
                <p className="doc-small-text">16</p>
            </div>
            <div className="cmds-grid-3" style={{textAlign: 'center'}}>
                <div style={{alignItems: 'center', display: 'flex', justifyContent: 'center', minHeight: '5rem'}}>
                    <CloseCircleIcon size="24" />
                </div>
                <p className="doc-small-text">24</p>
            </div>
            <div className="cmds-grid-3" style={{textAlign: 'center'}}>
                <div style={{alignItems: 'center', display: 'flex', justifyContent: 'center', minHeight: '5rem'}}>
                    <CloseCircleIcon size="32" />
                </div>
                <p className="doc-small-text">32</p>
            </div>
            <div className="cmds-grid-3" style={{textAlign: 'center'}}>
                <div style={{alignItems: 'center', display: 'flex', justifyContent: 'center', minHeight: '5rem'}}>
                    <CloseCircleIcon size="64" />
                </div>
                <p className="doc-small-text">64</p>
            </div>
        </div>
        <CodeBlock>
{`<CloseCircleIcon size="8" />
<CloseCircleIcon size="16" />
<CloseCircleIcon size="24" />
<CloseCircleIcon size="32" />
<CloseCircleIcon size="64" />`}
        </CodeBlock>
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
