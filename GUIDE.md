# Component guide

## General tips
- Keep surface area small
- Make it flexible
- Don't try to plan for every possible scenario
- Try to keep interoperable between React/Preact, and in the future some day web components.

## Props extension

### Provide extension
We provide props extension because we aim to make our abstraction light, if native form elements add new properties, we don't need to publish new versions, we allow whatever HTML allows by default, unless the default is so bad that it needs abstraction.

### Always spread before controlled props
This is so we don't sledgehammer props we intended to use.

Example:
```jsx
class RangeSlider extends Component {
    render() {
        const {name, ...props} = this.props;

        return (
            <input
                {...props}
                name={name}
                type="range"
            />
        );
    }
}   
```

## CSS extension and architecture

### Block element modifier for components
A quick primer on Block element modifier and why it suits our component structure:
```html
    <Block modifiers>
        <Element />
        <Element />
    </Block>
```
In practice this looks like this:
```jsx
    <div className="cmds-radio cmds-radio--dark">
        <input type="radio" className="cmds-radio__input" />
    </div>
```
The radio component is the block, the element is any child of cmds-radio, and so gets the __, and the modifier is dark, a variant of the radio. We only want to provide a single point of variation anywhere where variations occur, so the top level makes the most sense. Modifiers have scope of the entire component. This provides us with a lot of flexibility while we're trying to gain coverage of the app, we may, at a later date start removing this flexibility once/if we have a more strict system.

We use a library called classNames for this:
```jsx
import classNames from 'classnames';

const Radio = ({className}) => (
    <div className={classNames({
        'cmds-radio': true,
    }, className)}>
        <input type="radio" className="cmds-radio__input" />
    </div>
);
```

## Provide qa-hooks by default
Provide a css class-based qa-hook by default on all form elements, this will follow a form element. For example: a select box would be `qa-select` whereas any type of input would be `qa-input` regardless of attribute type.

We do this so test automation software like Selenium can easily find the elements we do.

## Composite components
When combining components we make use of Node's peer dependencies. This allows us to reduce duplication, keep components small and scalable, and mitigate possible CSS collisions with old and new versions. You can find peerDependencies in your `package.json`

```js
{
    "peerDependencies": {
        "react": ">=16.0.0"
    }
}
```

### Make use of children, and of the render props pattern
Rather than combining components by default, think about how you could accept children in one component that would allow the flexibility of adding another component inside of it as children, this means that you don't need to manage the inputs for that component too. For example:

```jsx
    <Button>
        Go Forward <AddIcon />
    <Button>
```
Because we composed its children with it, Button no longer has to manage all of the properties of the Icon it has inside of it, making the Button's surface area much smaller. This makes most sense when the children can be vary, or when the children themselves are quite complicated.

## Testing
Aim to test all inputs of each component, this way we can be sure that if a test breaks we know its likely a major version change that needs to occur in publishing.

## Publishing and documenting
Once a component has been reviewed, we will merge that component. Using `np` we'll publish that component to Nexus, the next step is to add it to the Website documentation.

Be sure to commit the version bump.

Each component by default has two entries in their `package.json`
```js
{
    "cmds:status": "stable", 
    "cmds:component": "the directory name",
    "cmds:menuname": "What appears in the sidebar",
}
```
This will add it to the website when the `docgen` command is run in the website directory. When you visit you'll see there's nothing on the page. To add an example you'll need to do the following:

1. Create an example component in the `website/src/components/Examples` directory, copying one of the other example files.  (we will provide a script to do this in the future)

2. Open the `index.js` in the `/Examples` directory and add the component reference in the `exampleRegister` object.

3. It should appear on the website now.

