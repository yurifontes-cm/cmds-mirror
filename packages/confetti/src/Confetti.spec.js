import {mount, shallow} from 'enzyme';
import React from 'react';
import { Confetti } from './Confetti';

describe('Confetti', () => {
    it('display confetti when triggered', () => {
        const wrapper = shallow(<Confetti />);

        expect(wrapper).toMatchSnapshot();
    });
});
