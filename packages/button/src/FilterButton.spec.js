import {render, screen, fireEvent} from '@testing-library/react';
import React, {useRef} from 'react';
import {FilterButton} from './FilterButton';
import {FilterIcon} from '@cmds/icon';

describe('FilterButton component', () => {
    it('should render', () => {
        const {container} = render(
            <FilterButton
                id="test"
                iconSlot={
                    <FilterIcon size="20" />
                }
                isFilterActive={false}
                onClear={() => {}}
            >
                Hello!
            </FilterButton>
        );

        expect(container).toBeTruthy();
    });

    it('should render clear/close button when in active state', () => {
        const {container} = render(
            <FilterButton
                id="test"
                iconSlot={
                    <FilterIcon size="20" />
                }
                isFilterActive={true}
                onClear={() => {}}
            >
                Hello!
            </FilterButton>
        );

        expect(container.querySelector('.cmds-filter-button__clear-btn')).toBeTruthy();
    });

    it('should restore focus to button when clear/close button is clicked', () => {
        const {container} = render(
            <FilterButton
                id="test"
                iconSlot={
                    <FilterIcon size="20" />
                }
                isFilterActive={true}
                onClear={() => {}}
            >
                Hello!
            </FilterButton>
        );

        fireEvent.click(container.querySelector('.qa-button-clear-btn-test'));

        expect(document.activeElement).toEqual(document.querySelector('.cmds-filter-button__text-btn'));
    });

    it('should accept React ref on inner button and allow focus behaviour', () => {
        const FilterButtonComponent = () => {

            const focusRef = useRef(null);

            return (
                <div>
                    <FilterButton
                        id="test"
                        iconSlot={
                            <FilterIcon size="20" />
                        }
                        isFilterActive={true}
                        onClear={() => {}}
                        ref={focusRef}
                    >
                        Hello!
                    </FilterButton>
                    <button className="qa-focuser" type="button" onClick={() => {
                        focusRef.current.focus();
                    }}>Focus</button>
                </div>
            )
        }

        const {container} = render(<FilterButtonComponent />);

        fireEvent.click(container.querySelector('.qa-focuser'));

        expect(document.activeElement).toEqual(document.querySelector('.cmds-filter-button__text-btn'));
    });
});
