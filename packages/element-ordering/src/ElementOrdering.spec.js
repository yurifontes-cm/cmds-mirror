import {mount} from 'enzyme';
import React from 'react';
import {ElementOrdering} from './ElementOrdering';

describe('ElementOrdering', () => {
    it('should order the children first, second, third', () => {
        const Item = ({children}) => <li>{children}</li>;

        const TestComponent = mount(
            <ElementOrdering Tag="ul">
                <Item order={3}>Third</Item>
                <Item order={1}>First</Item>
                <Item order={2}>Second</Item>
            </ElementOrdering>
        );

        expect(TestComponent).toMatchSnapshot();
    });
});
