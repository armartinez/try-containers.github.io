# Viewing details

Open an item in its own window to review it, read its full configuration, and work with it.

## Overview

Double-click a container, image or volume in the dashboard to open its details in a separate window. A row of tabs at the top of the window switches between what you can see about the item, and the toolbar holds the actions you can take on it.

![A screenshot of the details window of the nginx image, showing the History tab. Each layer is listed with the step that created it and its size.](image-details)

### Switch between tabs

Every details window has these tabs:

- term Info: A summary of the item.
- term Inspect: The item's full configuration, as JSON.

Some items have a tab of their own, which the window opens on:

- term Logs: For containers, the output of the container's process and the log of its virtual machine as it starts. For more information, see <doc:ReadingAContainersLogs>.
- term History: For images, the layers that make up the image, and the step that created each one.

Volumes have no tab of their own, so their window opens on Inspect.

### Review an item's summary

The Info tab shows:

- term Container: Its ID, image, operating system and architecture, the command it runs, when it last started, the ports it publishes, whether its root filesystem is read-only, whether virtualization and SSH agent forwarding are turned on, and its labels.
- term Image: Its tag, digest, size and creation date.
- term Volume: Its name, type, state, size and creation date, its driver and format, and its labels and driver options.

### Actions

The toolbar of the window depends on the item:

- term Container: Start or stop the container, or delete it.
- term Image: Run a container from the image, save it as a tar archive, or delete it. For more information, see <doc:RunningAContainer> and <doc:LoadingAndSavingImages>.

### Find reports about the item

If Containers recorded reports about the item, such as a task that failed or finished with a warning, click Reports in the toolbar to see them. The button shows a badge when there are reports you haven't read, and is dimmed when there's nothing reported. For more information, see <doc:ReviewingReports>.

## See Also

- <doc:ExploringTheDashboard>
- <doc:ReviewingReports>
