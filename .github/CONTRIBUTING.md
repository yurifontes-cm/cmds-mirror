# Contributing to the CMDS component library

This is a library designed to provide solutions to common UI problems at Campaign Monitor.
This repository is maintained by the UI Services team

Working in CMDS guidelines

So you’ve got a feature request, an idea to make things better, or a bug to fix?

- Step 1. Review existing issues to make sure you’re not creating a duplicate.
Save yourself and  our team the time.  All components use a prefix for issues. `component: nature of issue`.

- Step 2. Raise an issue. 
Our team needs time to assess whether the issue requires a fix, a discussion, or further investigation.  We need to make sure the relevant parties between UI and design have been consulted around the change made. Be sure you don’t go rogue-fixing problems we don’t consider problems, you’ll only be disappointed when it doesn’t get merged.

- Step 3. Analysis
Once the issue has been raised, and we’ve categorized it. We need to assess what the impact of the change would be to the wider system, as well as considering backward compatibility and upgrade strategy. We use this assessment as an indicator for what the versioning should be for the library.

- Step 4. Discussion & Collaboration
Discussion with team on best strategy to approach the problem. The UI team  has a lot of context around the library and the components as well as their wider usage within our apps.

- Step 5. Prioritization. 
We determine how urgent the change is - we have a system for approaching this. We aim to group non-breaking changes together so they don’t get blocked by breaking changes. This is important so that we don’t bottleneck other changes due to upgrade paths being difficult in the monolith. 

- Step 6. Execution. We/you do the code thing.

- Step 7. Pull request & review. The team takes into account previous discussions and we ensure  the relevant parties (design if applicable) are aware of the work/ have seen it / have reviewed it. HTML/CSS crew and Javascript crew need to have reviewed it. It's important here that your pull request name is searchable for us and since we don't use Jira it should match in name to its corresponding git issue.

- Step 8. Merge and publish
The code gets merged, we publish a version based on the agreed upon versioning.

- Step 9. Website documentation
The update is added to the website, test how it works on the website.

- Step 10. Website publish

- Step 11. Announce in #cm-ui

