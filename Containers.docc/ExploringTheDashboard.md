# Exploring the dashboard

Find your way around the Containers dashboard and menu bar item.

## Overview

The dashboard is where you manage everything in Containers. A sidebar lists its sections, and each section shows its items in a table.

![A screenshot of the Containers dashboard. The sidebar lists the Containers, Images, Volumes and Reports sections, and the Containers section shows three containers with their state, image, IP address and uptime.](dashboard)

### Switch between sections

The sidebar has these sections:

- term Containers: Your containers, with their state, image, IP address and uptime.
- term Images: The images in your library, with their tag and digest.
- term Volumes: Your volumes, with their size, type and whether a container uses them.
- term Reports: Under Activity, records of tasks that failed or finished with a warning. For more information, see <doc:ReviewingReports>.

Containers remembers the last section you opened, and returns to it the next time you open the dashboard.

### Actions

Select one or more rows, then use the buttons in the toolbar to work with them. The buttons depend on the section:

- term Containers: Start, stop, show details for, or delete the selected containers.
- term Images: Run a container from the selected image, show its details, or delete it.
- term Volumes and Reports: Show details for, or delete, the selected items.

Double-click a row to open its details in a separate window.

### Search and filter

Type in the search field in the toolbar to filter the current section. As you type, Containers suggests tokens that limit your search to a single column, such as a name or a state.

### Follow tasks as they run

Tasks that take a while, such as pulling an image or starting a container, show their progress on the item's row. You can keep working in the dashboard while they run.

If a task fails, the row shows an error indicator. Containers records a report about it, and about tasks that finish with a warning. The number next to Reports in the sidebar shows how many reports you haven't read.

### Check resource usage

The status bar at the bottom of the dashboard shows the resource usage of your running containers:

- term CPU: The processor use of your containers, as a percentage.
- term Memory: The memory your containers use. Hold the pointer over it to see how much they can use.
- term Network: The data your containers receive and send.
- term Disk: The data your containers read from and write to disk.

Hold the pointer over a reading to see its details. The readings update while the dashboard is visible.
### Use the menu bar item

Containers adds an item to the menu bar, so you can control it while you work in other apps. Click it to:

- See whether the container system is running.
- Open the dashboard (Command-D) or Settings (Command-Comma).
- Start, stop or reload the container system.
- Quit Containers (Command-Q).

The item's icon is filled while the container system is running.

### Choose where Containers appears

Containers shows its icon in the Dock and its item in the menu bar. To show only one of them:

1. Choose Containers > Settings, then click General.
2. Next to "Show Containers in", choose Dock and Menu Bar, Dock Only or Menu Bar Only.

If you remove the item from the menu bar another way, such as in System Settings, Containers keeps its icon in the Dock, so you can always get back to it.

To have Containers open when you log in, turn on "Open at login" in the same pane.
