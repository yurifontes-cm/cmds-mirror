#### 18.0.0 (31 Jan 2025)
* Change: reduce spacing between default tabs appearance from `48` to `4`.

#### 17.0.0 (30 Sep 2024)
* Change: `border-primary-dark` to `border-primary` as `border-primary-dark` is being phased out.

#### 16.1.10 (14 Aug 2024)
* Add: access to changing the lozenge 'border' via interface. `--cmds-interface-tabs-lozenge-border` defaults to `1px solid transparent`
#### 16.0.0 (5 Aug 2024)
* Change: `--cmds-g-color-stateful-selected` to `--cmds-g-color-background-focus`.
* Change: `--cmds-g-color-bg-light` to `--cmds-g-color-hover`.

#### 15.1.0 (9 Jul 2024)
* Update: Open up TabFilters select styling (on smaller viewports) to CSS custom props.

#### 15.0.0 (5 Jul 2024)
* Change: Rename `dark` appearance to `default`.
* Change: Open Tabs and TabFilters up to global theming with custom props.
* Change: Supplementary text colour to match primary text colour.

#### 14.0.2 (19 Mar 2024)
* Fix: Update `aria-labelledby` on tab panel to map correctly to tab.

#### 14.0.1 (13 Feb 2024)
* Fix: Generate variables.

#### 14.0.0 (13 Feb 2024)
* Update: Improve keyboard accessibility and follow WAI ARIA guidelines for manual tab activation.

#### 13.0.0 (30 Jan 2024)
* Update: Grey text colours `#717a8a` and `#8e9aad` to `#64748d`.

#### 12.0.1 (16 Dec 2023)
* Fix: Restore missing `$cmds-g-color-blue-600` colour.

#### 12.0.0 (15 Dec 2023)
* Update: Link colour from `#428cf4` to `#1a6ee4`.

#### 11.0.0 (12 Oct 2023)
* Change: Primary text color from `#434d5d` to `#2a2941`.

#### 10.0.0 (13 Jan 2023)
* Change: Deprecate `bright` appearance.
* Update: Improve screen reader experience.
* Change: Update component to be function-based.
* Add: Focus ring to Tabs and TabFilter.

#### 9.0.0 (19 Dec 2022)
* Change: Make `@solar/react-select` and external.

#### 8.0.0 (8 Dec 2022)
* Remove: `children` prop from `TabFilters` to increase the flexibility of its use cases, we encourage the addition of an `aria-live="polite"` on the recipient of the state changes.

#### 7.0.2 (8 Dec 2022)
* Fix: add id to `TabFilter` select so qa hook has unique name

#### 7.0.1 (6 Dec 2022)
* Add: export interface `TabFilterItems`

#### 7.0.0 (22 Nov 2022)
* Add: `@solar/react-select` to enable responsive `TabFilter`

#### 6.0.0 (26 Sep 2022)
* Remove: `version` property.

### 5.4.0 (9 Aug 2022)
* Add: new `<TabFilters>` component to capture the cases where Tabs are used as filters, such as on our infinite scrolling tables.

### 5.3.2 (26 Nov 2021)
* Fix: Introduce `pointer-events: none` to prevent the label capturing the event.

### 5.3.1 (19 Aug 2021)
* Add: Add `qa-hook` to the tabs tab element.

#### 5.3.0 (2 Jul 2021)
* Add: New appearance, `lozenge-unbordered`. The same as `lozenge` but with the border removed.

#### 5.2.0 (20 Apr 2021)
* Add: `version` prop to manage visual breaking changes.

#### 5.1.2 (9 Nov 2020)
* Fix: Add more specific CSS so that `lozenge` appearance and `topSpacing="none"` work correctly.

#### 5.1.1 (9 Nov 2020)
* Fix: Adjust bottom border and spacing of `lozenge` appearance.

#### 5.1.0 (26 Oct 2020)
* Add: New appearance, `lozenge`.

#### 5.0.0 (24 Sep 2020)
* Change: Tabs spacing horizontal adjusted per design change. It now has 16px on either side.
* Fix: `user-select: none` to prevent accidental dragging on text.
* Fix: Missing key in generated items provided some annoying console log noise.

#### 4.3.0 (3 Aug 2020)
* Add: `topSpacing` property for Tab, which allows the default top spacing to be removed.

#### 4.2.0 (8 Jul 2020)
* Add: CSS Custom properties.

#### 4.1.0 (10 Mar 2020)
* Add: `qaOverride` prop, this prop is designed to make it easier when replacing older UI and maintaining the same qa hook instead of only having the auto generated one.

#### 4.0.0 (19 Nov 2019)
* Change: Add mandatory id for tabs so we can generate qa hook

#### 3.1.2 (11 Oct 2019)
* Fix: Adjust vertical alignment for smaller containing widths.

#### 3.1.1 (20 Sep 2019)
* Fix: Make `activeTab` prop optional.

#### 3.1.0 (19 Sep 2019)
* Add: `activeTab` prop.

#### 3.0.2 (19 Sep 2019)
* Fix: Remove `tabIndex={0}` from tab content to remove focus state.

#### 3.0.1 (23 Aug 2019)
* Fix: Remove highlight color from inactive tab titles.

#### 3.0.0 (21 Aug 2019)
* Change: Remove padding bottom on the tabs panel

#### 2.0.0 (20 Aug 2019)
* Change: by default tabs will now be a dark grey, it now takes an appearance and that appearance will give it a dark or bright (blue) appearance.

#### 1.0.3 (12 Mar 2019)
* Update: Remove redundant `isActive` prop.

#### 1.0.0 (18 Jan 2019)
* Change: Rewrite component in Typescript with Type definitions.

#### 0.2.0 (31 Dec 2018)
* 🎉 Initial Release
