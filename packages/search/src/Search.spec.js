import {shallow} from 'enzyme';
import React from 'react';
import {Search} from './Search';

describe('Search', () => {
    it('should render correctly', () => {
        const testComponent = shallow(<Search id="searchymcsearch" label="Standard input" />);

        expect(testComponent).toMatchSnapshot();
    });
});
