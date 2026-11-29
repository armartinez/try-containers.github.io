# Containers Website Contributor’s Guide

Welcome to the Containers community, and thank you for contributing!
This guide explains how to get involved with the website and its documentation.

* [Licensing](#licensing)
* [Issue Tracking](#issue-tracking)
* [Pull Requests](#pull-requests)
* [Writing Documentation](#writing-documentation)
* [AI Contribution Guidelines](#ai-contribution-guidelines)
* [Code of Conduct](#code-of-conduct)
* [Maintainers](#maintainers)

## Licensing

The website and its documentation are released under the
[Apache License 2.0](LICENSE).

By submitting a pull request or otherwise contributing to this project, you
agree that your contribution is licensed under the Apache License 2.0, as
described in its section 5, and that you are the author of your contribution,
or otherwise have the right to submit it under these terms.

This covers the website only. The Containers app has its own license and
contribution terms, described in the
[Containers](https://github.com/try-containers/Containers) repo.

## Issue Tracking

To report a problem with the website or the documentation, such as a broken
link or a step that no longer matches the app, use
[GitHub Issues](https://github.com/try-containers/try-containers.github.io/issues/new)
in this repo.

To file a bug or feature request for the app itself, use the
[Containers](https://github.com/try-containers/Containers/issues/new/choose) repo.

Before working on an issue, comment on it or ask a maintainer to assign it to you.
This prevents multiple people from working on the same thing.

## Pull Requests

When preparing a pull request, follow this checklist:

* Imitate the conventions of the surrounding HTML, CSS and articles.
* Build the website with `scripts/build-website.sh`, and make sure it finishes
  without warnings. The pull request's build fails otherwise.
* Preview your change locally, as described in the [README](README.md#preview-the-website),
  in both the Light and Dark appearances, and at a narrow window width.
* If you changed how a page looks, add a screenshot to the pull request.
* If you changed a link or the copyright in a footer, change it in all three
  footers, as described in the [README](README.md#keep-the-footers-in-sync).
* Follow the [seven rules](https://cbea.ms/git-commit/#seven-rules) of great Git commit messages:
  * Separate subject from body with a blank line.
  * Limit the subject line to 50 characters.[^not-enforced]
  * Capitalize the subject line.
  * Do not end the subject line with a period.
  * Use the imperative mood in the subject line.
  * Wrap the body at 72 characters.[^not-enforced]
  * Use the body to explain what and why vs. how.

> [!IMPORTANT]
> If you plan to make substantial changes, such as a new page or a new section
> of the documentation, we encourage you to first discuss them by filing a
> [GitHub Issue](https://github.com/try-containers/try-containers.github.io/issues/new).
> This will save time and increases the chance of your pull request being accepted.

[^not-enforced]: This rule is not enforced in this project.

### .gitignore contributions

We do not currently accept contributions to add editor specific additions to the root `.gitignore`. We urge contributors to make a global `.gitignore` file with the rulesets they may want to add instead. A global `.gitignore` file can be set like so:

```bash
git config --global core.excludesfile ~/.gitignore
```

## Writing Documentation

The documentation describes the app, as people use it. Before you document a
feature, try it in the latest version of the app, and describe what you see:

* Use the app's own names for its windows, sections, buttons and options.
* Write steps as a numbered list, each starting with what to do.
* Keep each article to one task or topic, and link related articles in a
  See Also section.

## AI Contribution Guidelines

We welcome thoughtful use of AI tools in your contributions to this repository. We ask that you adhere to these rules in order to preserve the project's integrity, clarity, and quality, and to respect maintainer bandwidth:

* You should be able to explain and justify every line of code or documentation that was generated or assisted by AI. Your submission should reflect your own understanding and intent.
* Check that AI-written documentation matches the app. Describing a button or option the app doesn't have misleads readers.
* Avoid dumping AI-generated walls of text that you cannot explain. Low-effort, unexplained submissions will be deprioritized to protect maintainer bandwidth.

## Code of Conduct

To clarify what is expected of our contributors and community members, the Containers project has adopted the code of conduct defined by the Contributor Covenant. For more detail, please read the [Code of Conduct](CODE_OF_CONDUCT.md).

## Maintainers

The project’s maintainer is [@armartinez](https://github.com/armartinez). Request a review from them once your pull request is ready.
