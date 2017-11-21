import React from 'react';

import {storiesOf} from '@storybook/react';

import {
    AddIcon,
    ArrowRightIcon,
    ArrowDownIcon,
    CaretIcon,
    CloseCircleIcon,
    CloseIcon,
    RemoveIcon,
    ResetIcon,
    SearchIcon
} from '../src/index.js';

storiesOf('AddIcon', module).add('All sizes', () => (
    <div>
        <AddIcon size="8" />
        <AddIcon size="16" />
        <AddIcon size="24" />
        <AddIcon size="32" />
        <AddIcon size="64" />
    </div>
));

storiesOf('ArrowDownIcon', module).add('All sizes', () => (
    <div>
        <ArrowDownIcon size="8" />
        <ArrowDownIcon size="16" />
        <ArrowDownIcon size="24" />
        <ArrowDownIcon size="32" />
        <ArrowDownIcon size="64" />
    </div>
));

storiesOf('ArrowRightIcon', module).add('All sizes', () => (
    <div>
        <ArrowRightIcon size="8" />
        <ArrowRightIcon size="16" />
        <ArrowRightIcon size="24" />
        <ArrowRightIcon size="32" />
        <ArrowRightIcon size="64" />
    </div>
));

storiesOf('CaretIcon', module).add('All sizes', () => (
    <div>
        <CaretIcon size="8" />
        <CaretIcon size="16" />
        <CaretIcon size="24" />
        <CaretIcon size="32" />
        <CaretIcon size="64" />
    </div>
));

storiesOf('CloseIcon', module).add('All sizes', () => (
    <div>
        <CloseIcon size="8" />
        <CloseIcon size="16" />
        <CloseIcon size="24" />
        <CloseIcon size="32" />
        <CloseIcon size="64" />
    </div>
));

storiesOf('CloseCircleIcon', module).add('All sizes', () => (
    <div>
        <CloseCircleIcon size="8" />
        <CloseCircleIcon size="16" />
        <CloseCircleIcon size="24" />
        <CloseCircleIcon size="32" />
        <CloseCircleIcon size="64" />
    </div>
));

storiesOf('RemoveIcon', module).add('All sizes', () => (
    <div>
        <RemoveIcon size="8" />
        <RemoveIcon size="16" />
        <RemoveIcon size="24" />
        <RemoveIcon size="32" />
        <RemoveIcon size="64" />
    </div>
));

storiesOf('ResetIcon', module).add('All sizes', () => (
    <div>
        <ResetIcon size="8" />
        <ResetIcon size="16" />
        <ResetIcon size="24" />
        <ResetIcon size="32" />
        <ResetIcon size="64" />
    </div>
));

storiesOf('SearchIcon', module).add('All sizes', () => (
    <div>
        <SearchIcon size="8" />
        <SearchIcon size="16" />
        <SearchIcon size="24" />
        <SearchIcon size="32" />
        <SearchIcon size="64" />
    </div>
));

