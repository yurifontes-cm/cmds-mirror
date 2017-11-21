import React from 'react';

import {storiesOf} from '@storybook/react';

import {AddIcon, ArrowDownIcon, CaretIcon, CloseCircleIcon, CloseIcon, RemoveIcon, ResetIcon, SearchIcon} from '../src/index.js';

storiesOf('AddIcon', module).add('Basic', () => <AddIcon />);
storiesOf('ArrowDownIcon', module).add('Basic', () => <ArrowDownIcon />);
storiesOf('CaretIcon', module).add('Basic', () => <CaretIcon />);
storiesOf('CloseCircleIcon', module).add('Basic', () => <CloseCircleIcon />);
storiesOf('CloseIcon', module).add('Basic', () => <CloseIcon />);
storiesOf('RemoveIcon', module).add('Basic', () => <RemoveIcon />);
storiesOf('ResetIcon', module).add('Basic', () => <ResetIcon />);
storiesOf('SearchIcon', module).add('Basic', () => <SearchIcon />);
