import {mount, shallow} from 'enzyme';
import React from 'react';
import {ToggleActive} from './ToggleActive';

describe('ToggleActive', () => {
    it('should work', () => {
        const testComponent = mount(
            <ToggleActive>
                {({activeKey, toggleActive}) => {
                    return (
                        <div>
                            {activeKey.myKey && <p>Active!</p>}

                            <button onClick={toggleActive('myKey')}
                                style={{background: '#333', color: '#fff', padding: '1rem'}}
                            >
                                Toggle
                            </button>
                        </div>
                    );
                }}
            </ToggleActive>
        );

        expect(testComponent).toMatchSnapshot();
    });

    it('should work with multiple items', () => {
        const testComponent = mount(
            <ToggleActive>
                {({toggleActive, activeKey}) => {
                    return (
                        <div>
                            <div>
                                <button
                                    onClick={toggleActive('one')}
                                    style={{background: '#333', padding: '1rem', border: '1px solid #fff', color: '#fff'}}
                                >
                                    Toggle one
                                </button>

                                <button
                                    onClick={toggleActive('two')}
                                    style={{background: '#333', padding: '1rem', border: '1px solid #fff', color: '#fff'}}
                                >
                                    Toggle two
                                </button>

                                <button
                                    onClick={toggleActive('three')}
                                    style={{background: '#333', padding: '1rem', border: '1px solid #fff', color: '#fff'}}
                                >
                                    Toggle three
                                </button>
                            </div>

                            <div>
                                {activeKey.one || activeKey.default ? <div>One</div> : null}
                                {activeKey.two && <div>Two</div>}
                                {activeKey.three && <div>Three</div>}
                            </div>
                        </div>
                    );
                }}
            </ToggleActive>
        );

        expect(testComponent).toMatchSnapshot();
    });

    it('should allow for an always on mode', () => {
        const testComponent = mount(
            <ToggleActive>
                {({toggleActive, activeKey}) => {
                    return (
                        <div>
                            <div>
                                <button
                                    onClick={toggleActive('one', true)}
                                    style={{background: '#333', padding: '1rem', border: '1px solid #fff', color: '#fff'}}
                                >
                                    Toggle one
                                </button>

                                <button
                                    onClick={toggleActive('two', true)}
                                    style={{background: '#333', padding: '1rem', border: '1px solid #fff', color: '#fff'}}
                                >
                                    Toggle two
                                </button>

                                <button
                                    onClick={toggleActive('three', true)}
                                    style={{background: '#333', padding: '1rem', border: '1px solid #fff', color: '#fff'}}
                                >
                                    Toggle three
                                </button>
                            </div>

                            <div>
                                {activeKey.one || activeKey.default ? <div>One</div> : null}
                                {activeKey.two && <div>Two</div>}
                                {activeKey.three && <div>Three</div>}
                            </div>
                        </div>
                    );
                }}
            </ToggleActive>
        );

        expect(testComponent).toMatchSnapshot();
    });
});
