# cmds
>cmds. Campaign Monitor Design System

## Prereq
 * Install [node/npm](https://nodejs.org/en/)

## Getting started
Run it at the root of the monorepo first and then run it again on the package you want to work on
```
$ npm install
```

To develop component locally, we use storybook. Additional stories can be defined in `stories/index.js` for each component.
```
$ npm run storybook
```

## Creating a component
To create a component use this command from the root directory:
``` 
$ npm run generate -- -c myComponent
```

This will create a directory in `/packages` for `myComponent`
This will create a .jsx, .scss, .spec.js, and index.js file. This will also set up docs and storybook.

## Testing
Tests are specified in the `myComponent.spec.js` file. Snapshot tests are useful, but try to include tests that check for text and length:

### Example snapshot test
```
it('should render', () => {
    const wrapper = mount(<Checkbox id="book-copy"
        label="Please send me a copy of the book" />);

    expect(wrapper).toMatchSnapshot();
});
```

### Example test to check text content
```
it('should render with empty state if isEmpty is true', () => {
    const wrapper = mount(
        <Statistic
            id="empty-value"
            isEmpty={true}
        />
    );
    expect(wrapper.find('.cmds-statistic__value').text()).toEqual('No results at this time—');
});
```

### Example test to check that an element is present
```
it('should render the info banner', () => {
    const bannerInfo = mount(
        <Banner appearance="info">
            <p>Campaign Monitor</p>
        </Banner>
    );

    expect(bannerInfo.find('.cmds-banner--info').length).toEqual(1);
});
```

## Publish
To see an example of the final dist output you can run
```
$ npm run prepublish
```
The following will run a prepub.sh scripts from the root of the mono repo and generates
a dist on the subpackage folder.

### Publishing Procedure:
– Make sure you update any stories, tests, and documentation that is required
- Get an LGTM on your PR
- Make sure all the builds/tests are green on your branch
- Merge your PR
- Run np or `npm version {patch|minor|major}` locally to create an npm version (npm version also increments the package.json)
- Make sure to update `CHANGELOG.md` on your package/docs folder
- `npm publish`
- Push your changelog and package.json changes to master
- To deploy documentation updates, click “Run” next to Build CMDS Website [in TeamCity](http://campmon.com/teamcity/project.html?projectId=engineering_cmds_Cmds)
- Shout in the **#ui-cm** channel for any minor or major changes

### Pre-releasing
In the event you wish to test your changes on the documentation site, follow these steps:

- Run `np` in the appropriate package directory and choose either premajor, preminor, or prepatch, depending on your update
- Go to the `packages/website` directory and run `npm install @cmds/myComponent@next` (replace `myComponent` with your component name)
- Make/test any changes as required
- When you are ready to publish run `np` in the package directory again, but select the release type without the “pre”

## Documentation
There is a package `website` in this repo which has a script that uses react-docgen to traverse through all the packages directory to find all the doc files under `packages/{mypackage}/docs/`. This will output a `docs.js` json data which is then used to populate the cmds doc website.

```
cd packages/website
npm start
```

if you have any packages that you haven't installed in the repo, this will throw an error - go to the appropriate package and `npm install` (or `lerna bootstrap` should do the same for all packages)


## A note for developing on Windows

Not all the scripts in this project are Windows compatible; you may need to tack on "sh" before script running, for example in individual component package.json files:

`"prepub": "npm run audit && ./scripts/prepub.sh",`

would become:
`"prepub": "npm run audit && sh ./scripts/prepub.sh",`
