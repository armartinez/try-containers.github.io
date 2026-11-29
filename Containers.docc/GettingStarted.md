# Getting started with Containers

Install Containers, set up the container system, and start working with images and containers.

## Overview

Containers needs a Mac with Apple silicon running macOS 26 or later. Download it for free from the Mac App Store.

### Set up the container system

The first time you open Containers, it sets up the container system: it downloads the Linux kernel and the init image that every container's virtual machine boots from, then opens the dashboard. Keep your Mac connected to the internet until setup finishes. If the folder it uses has no default kernel, Containers asks before it installs the recommended one: click Install.

If setup fails, Containers shows what went wrong. Choose Try Again to restart it.

### Start and stop the container system

The container system starts when you open Containers. To start it yourself instead, choose Containers > Settings, click General, then turn off "Start the container system when Containers opens".

While the container system is stopped, you can't work with your containers, images or volumes. They appear in the dashboard while the container system is running.

To start or stop the container system, do one of the following, then choose Start or Stop:

- In the status bar at the bottom of the dashboard, click the system's status, such as System running.
- Click the Containers item in the menu bar.

Choose Reload to restart the container system.

![A screenshot of the Containers dashboard, with the menu that opens from System running in the status bar, showing the Settings, Stop, Reload and Quit commands.](status-bar-menu)

> Note: Stopping the container system stops every container that's running.

If the container system can't start, the dashboard shows what went wrong. Click Try Again to start it again, or, when a setting needs to change first, click Open Settings.

### Next steps

Add an image to your library, then run a container from it:

- <doc:PullingAnImage>
- <doc:RunningAContainer>
