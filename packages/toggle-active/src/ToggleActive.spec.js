import {mount, shallow} from 'enzyme';
import React from 'react';
import {ToggleActive} from './ToggleActive';

describe('ToggleActive', () => {
    it('should work', () => {
        const testComponent = mount(
            <ToggleActive>
                {({isActive, toggleActive}) => {
                    return (
                        <div>
                            {isActive && <p>Active!</p>}

                            <button onClick={toggleActive}
                                style={{background: '#333', color: '#fff'}}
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
});
