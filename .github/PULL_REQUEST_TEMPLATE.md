## Checklist to make sure this is ready to publish

### Issue
- [ ] Checked whether the issue existed already / raised an issue with the team and had some discussion
- [ ] **Documented approach** in issue / PR
- [ ] PR includes Fixes: #issuenumber (this will help auto-close the issue when merged)
- [ ] **Short description** of the change
- [ ] **Changelog** updated with relevant semantic versioning change (breaking/addition/fix)
- [ ] **Screenshot** of the new component or changes in the PR

### Testing
- [ ] Published pre-release version
- [ ] Tested `pre-release` in an environment like `prototypes-build` or `createsend`
- [ ] Cross browser tested
- [ ] Written tests to cover the expected behaviour of the component and/or you've created permutations in the preview app

### Documentation
- [ ] Ensure any relevant documentation files are updated such as `customProps`
- [ ] If you changed a variable, did you update the `variables.js` file?
- [ ] Website documentation update for examples with `pre-release`

### Post release reminders
- [ ] Publish intended version, install in the root and in  `/packages/website`
- [ ] Run the website and ensure your change is reflected
