# Reviewing reports

Find out why a task failed or finished with a warning, using the reports Containers records.

## Overview

When a task such as pulling an image, building one, or starting a container fails or finishes with a warning, Containers records a report about it. A report keeps the error or warning and the full output of the task, so you can find out what happened after the fact.

Each report has a level:

- term Error: The task failed.
- term Warning: The task finished, but something needs your attention.

Reports are kept in the storage folder.

### Browse reports

The Reports section of the dashboard lists every report, with its level, the name of the item, its kind, the type of task, the message and the date. Double-click a report to open it in a separate window.

![A screenshot of the Reports section of the dashboard, listing an image that couldn't be pulled, a container that couldn't be started and an image that couldn't be built.](reports)

To see only the reports for a single container, image or volume, open the item's details and click the Reports button in the toolbar.

### Filter reports

Use the search bar of the Reports section to build a filter from one or more rules. Each rule compares a column, such as Name, Kind, Type, Message or Date, with a value, using a comparison such as Contains or Equals.

To use a filter again later, save it as a search.

### Share or remove reports

To find a report's files on your Mac, Control-click the report, then choose Reveal in Finder. You can attach them to a bug report when you [open an issue](https://github.com/try-containers/Containers/issues/new/choose).

To remove reports you no longer need, select them, then click Delete in the toolbar.

## See Also

- <doc:ViewingDetails>
