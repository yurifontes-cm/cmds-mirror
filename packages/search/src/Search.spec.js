import {mount, shallow} from 'enzyme';
import React from 'react';
import {Search} from './Search';
import {Button} from '../../Button';

describe('Search', () => {
    it('should render correctly', () => {
        const testComponent = shallow(<Search id="searchymcsearch" label="Standard input" />);

        expect(testComponent).toMatchSnapshot();
    });

    // it('should render button', () => {
    //     const testComponent = mount(
    //         <div className="cmds-grid cmds-grid--fluid">
    //             <Search label="Standard input" />
    //             <Button>Search</Button>
    //         </div>
    //     );

    //     expect(testComponent).toMatchSnapshot();
    // });
});
