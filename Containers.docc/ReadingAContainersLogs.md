# Reading a container's logs

Follow what a container's process prints, and find out why a container fails to start.

## Overview

Double-click a container in the Containers section of the dashboard to open its details. The window opens on the Logs tab, which shows two logs:

- term Output: Everything the container's process writes to its standard output and standard error.
- term Boot: The log of the container's virtual machine as it starts. Check it when a container fails to start.

The logs update as the container writes to them, and stay at the end, so you always see the latest lines.

![A screenshot of the details window of the reverse-proxy container, showing the Output log of the Logs tab with the lines nginx printed as it started.](container-logs)

## See Also

- <doc:RunningAContainer>
- <doc:ViewingDetails>
