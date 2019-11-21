import {mount, shallow} from 'enzyme';
import React from 'react';
import {Steps} from './steps';
import {StepsIcon} from '@cmds/icon';

describe('Steps', () => {
    it('shows a StepsIcon', () => {
        const wrapped = shallow(<Steps />);

        expect(wrapped.find(StepsIcon).length).toEqual(1);
    });
});
