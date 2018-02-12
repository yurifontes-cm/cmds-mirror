import React from 'react';
import {SecondaryNavigationItem} from './SecondaryNavigationItem';
import {shallow} from 'enzyme';

describe('SecondaryNavigationItem', () => {
    it('should render correctly', () => {
        const testComponent = shallow(<SecondaryNavigationItem divider={false} name="bob" link="#" />);
        expect(testComponent).toMatchSnapshot();
    });

    it('should render the divider', () => {
        const testComponent = shallow(<SecondaryNavigationItem divider={true} name="bob" link="#" />);
        expect(testComponent).toMatchSnapshot();
    });

    it('should add a qahook', () => {
        const testComponent = shallow(<SecondaryNavigationItem qaHook="bobs" divider={true} name="bob" link="#" />);
        expect(testComponent).toMatchSnapshot();
    });
});

