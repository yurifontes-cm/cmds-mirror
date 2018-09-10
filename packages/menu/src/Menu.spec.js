import {mount, shallow} from 'enzyme';
import React from 'react';
import {Menu} from './Menu';

/**
 * TESTS
 * it should render with an aria label
 * it should render its children
 */
describe('Menu', () => {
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
