import React from 'react';
import {
    AddIcon,
    ArrowRightIcon,
    ArrowDownIcon,
    CaretIcon,
    CheckIcon,
    CloseCircleIcon,
    CloseIcon,
    DownloadIcon,
    RemoveIcon,
    ResetIcon,
    SearchIcon
} from '../src';
import {CodeBlock} from '../../website/src/components/CodeBlock';


const IconVarieties = () => (
    <div>
        <div className="doc-o-container">
            <input type="checkbox" className="c-codeblock-action" id="icon-types" />
            <div className="cmds-grid cmds-grid--v-center">
                <h3 className="doc-h3">Types</h3>
                <div className="cmds-grid--split">
                    <label className="c-codeblock-trigger" htmlFor="icon-types">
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
    CheckIcon,
    CloseCircleIcon,
    CloseIcon,
    DownloadIcon,
    RemoveIcon,
    ResetIcon,
    SearchIcon
} from '@cmds/icon';

<AddIcon size="32" />
<ArrowDownIcon size="32" />
<ArrowRightIcon size="32" />
<CaretIcon size="32" />
<CheckIcon size="32" />
<CloseCircleIcon size="32" />
<CloseIcon size="32" />
<DownloadIcon size="32" />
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
                <CaretIcon size="32" />
                <CheckIcon size="32" />
                <CloseCircleIcon size="32" />
                <CloseIcon size="32" />
                <DownloadIcon size="32" />
                <RemoveIcon size="32" />
                <ResetIcon size="32" />
                <SearchIcon size="32" />
            </div>
        </div>
    </div>
);

export {IconVarieties};
