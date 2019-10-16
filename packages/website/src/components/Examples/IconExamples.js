import React, {PureComponent} from 'react';
import {CodeBlock} from '~components/CodeBlock';
import {Button} from '@cmds/button';
import {Spacing} from '@cmds/spacing';
import {Table, Th, Td} from '@cmds/table';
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
                <Spacing insideVerticalSize="base">
                    <Spacing childrenSize="base">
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
        <Spacing childrenSize="medium">
            <Table className="c-props-table">
                <thead>
                    <Th textAlign="left" width="15%">Icon</Th>
                    <Th textAlign="left">Name</Th>
                    <Th textAlign="left" width="55%">Purpose</Th>
                </thead>
                <tbody>
                    <tr>
                        <Td verticalAlign="middle"><AddIcon size="32" className="cmds-g-block" /></Td>
                        <Td verticalAlign="middle"><code className="c-props__name">&lt;AddIcon /&gt;</code></Td>
                        <Td verticalAlign="middle"></Td>
                    </tr>
                    <tr>
                        <Td verticalAlign="middle"><ArrowDownIcon size="32" className="cmds-g-block" /></Td>
                        <Td verticalAlign="middle"><code className="c-props__name">&lt;ArrowDownIcon /&gt;</code></Td>
                        <Td verticalAlign="middle">An indicator that more content can be seen but is currently hidden.</Td>
                    </tr>
                    <tr>
                        <Td verticalAlign="middle"><ArrowRightIcon size="32" className="cmds-g-block" /></Td>
                        <Td verticalAlign="middle"><code className="c-props__name">&lt;ArrowRightIcon /&gt;</code></Td>
                        <Td verticalAlign="middle"></Td>
                    </tr>
                    <tr>
                        <Td verticalAlign="middle"><CautionIcon size="32" className="cmds-g-block" /></Td>
                        <Td verticalAlign="middle"><code className="c-props__name">&lt;CautionIcon /&gt;</code></Td>
                        <Td verticalAlign="middle"></Td>
                    </tr>
                    <tr>
                        <Td verticalAlign="middle"><CaretIcon size="32" className="cmds-g-block" /></Td>
                        <Td verticalAlign="middle"><code className="c-props__name">&lt;CaretIcon /&gt;</code></Td>
                        <Td verticalAlign="middle"></Td>
                    </tr>
                    <tr>
                        <Td verticalAlign="middle"><CheckIcon size="32" className="cmds-g-block" /></Td>
                        <Td verticalAlign="middle"><code className="c-props__name">&lt;CheckIcon /&gt;</code></Td>
                        <Td verticalAlign="middle"></Td>
                    </tr>
                    <tr>
                        <Td verticalAlign="middle"><CloseCircleIcon size="32" className="cmds-g-block" /></Td>
                        <Td verticalAlign="middle"><code className="c-props__name">&lt;CloseCircleIcon /&gt;</code></Td>
                        <Td verticalAlign="middle"></Td>
                    </tr>
                    <tr>
                        <Td verticalAlign="middle"><CloseIcon size="32" className="cmds-g-block" /></Td>
                        <Td verticalAlign="middle"><code className="c-props__name">&lt;CloseIcon /&gt;</code></Td>
                        <Td verticalAlign="middle">Used on a button to close Modals or dismiss feedback indicators such as Banner and Toast.</Td>
                    </tr>
                    <tr>
                        <Td verticalAlign="middle"><DownloadIcon size="32" className="cmds-g-block" /></Td>
                        <Td verticalAlign="middle"><code className="c-props__name">&lt;DownloadIcon /&gt;</code></Td>
                        <Td verticalAlign="middle">Used on a button for an action to download a file or document.</Td>
                    </tr>
                    <tr>
                        <Td verticalAlign="middle"><InfoIcon size="32" className="cmds-g-block" /></Td>
                        <Td verticalAlign="middle"><code className="c-props__name">&lt;InfoIcon /&gt;</code></Td>
                        <Td verticalAlign="middle"></Td>
                    </tr>
                    <tr>
                        <Td verticalAlign="middle"><RemoveIcon size="32" className="cmds-g-block" /></Td>
                        <Td verticalAlign="middle"><code className="c-props__name">&lt;RemoveIcon /&gt;</code></Td>
                        <Td verticalAlign="middle"></Td>
                    </tr>
                    <tr>
                        <Td verticalAlign="middle"><ResetIcon size="32" className="cmds-g-block" /></Td>
                        <Td verticalAlign="middle"><code className="c-props__name">&lt;ResetIcon /&gt;</code></Td>
                        <Td verticalAlign="middle"></Td>
                    </tr>
                    <tr>
                        <Td verticalAlign="middle"><SearchIcon size="32" className="cmds-g-block" /></Td>
                        <Td verticalAlign="middle"><code className="c-props__name">&lt;SearchIcon /&gt;</code></Td>
                        <Td verticalAlign="middle"></Td>
                    </tr>
                    <tr>
                        <Td verticalAlign="middle"><TickIcon isActive={true} size="32" className="cmds-g-block" /></Td>
                        <Td verticalAlign="middle"><code className="c-props__name">&lt;TickIcon /&gt;</code></Td>
                        <Td verticalAlign="middle"></Td>
                    </tr>
                </tbody>
            </Table>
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
    SearchIcon,
    TickIcon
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
