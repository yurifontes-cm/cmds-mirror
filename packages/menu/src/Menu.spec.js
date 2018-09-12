import {mount, shallow} from 'enzyme';
import React from 'react';
import {Menu} from './Menu';

describe('Menu', () => {
    it('should render its children', () => {
        const wrapper = mount(
            <Menu>
                <p className="qa-test-menu">Yep</p>
            </Menu>
        );

        expect(wrapper.find('.qa-test-menu').length).toEqual(1);
    });

    it('should render with an aria label', () => {
        const wrapper = shallow(
            <Menu ariaLabel="super menu">
                <p className="qa-test-menu">Yep</p>
            </Menu>
        );

        expect(wrapper.find('nav[aria-label="super menu"]').length).toEqual(1);

    });

    it('should render correctly', () => {
        const testComponent = mount(
            <Menu>
                <div>
                    <h2 className="cmds-heading-sub-title">First part</h2>
                    <ul>
                        <li>
                            <a href="#">Navigation item 1</a>
                        </li>
                        <li>
                            <a href="#">Navigation item 2</a>
                        </li>
                        <li>
                            <a href="#">Navigation item 3</a>
                        </li>
                    </ul>
                </div>

                <div>
                    <h2 className="cmds-heading-sub-title">Second part</h2>
                    <ul>
                        <li>
                            <a href="#">Navigation item 1</a>
                        </li>
                        <li>
                            <a href="#">Navigation item 2</a>
                        </li>
                        <li>
                            <a href="#">Navigation item 3</a>
                        </li>
                        <li>
                            <a href="#">Navigation item 4</a>
                        </li>
                    </ul>
                </div>
            </Menu>
        );

        expect(testComponent).toMatchSnapshot();
    });
});
