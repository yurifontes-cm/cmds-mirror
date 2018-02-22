import {mount} from 'enzyme';
import React from 'react';
import {ElementFilter} from './ElementFilter';

describe('ElementFilter', () => {
    it('should filter out children components with enabled false', () => {
        const Item = ({children}) => <li>{children}</li>;
        const TestComponent = mount(
            <ElementFilter>
                <Item enabled={true}>Yep</Item>
                <Item enabled={false}>Nope</Item>
                <Item enabled={true}>Hokay</Item>
            </ElementFilter>
        );

        expect(TestComponent).toMatchSnapshot();
    });

    it('should not filter children without the filter prop', () => {
        const Item = ({children}) => <li>{children}</li>;
        const TestComponent = mount(
            <ElementFilter>
                <Item>Yep</Item>
                <Item enabled={false}>Nope</Item>
                <Item enabled={true}>Hokay</Item>
            </ElementFilter>
        );

        expect(TestComponent).toMatchSnapshot();
    });

    it('should should set the tag to ul', () => {
        const Item = ({children}) => <li>{children}</li>;
        const TestComponent = mount(
            <ElementFilter Tag="ul">
                <Item>Yep</Item>
                <Item enabled={false}>Nope</Item>
                <Item enabled={true}>Hokay</Item>
            </ElementFilter>
        );

        expect(TestComponent).toMatchSnapshot();
    });
});
