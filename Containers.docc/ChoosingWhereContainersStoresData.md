# Choosing where Containers stores data

Keep your containers, images and volumes on another disk.

## Overview

Containers keeps all its data in one folder: containers, images, volumes, networks, the Linux kernel, and build data. By default, this folder is in your Library folder, on your startup disk.

Images and volumes can take up a lot of space. To keep them on another disk, such as an external drive, change the storage location.

### Change the storage location

1. Choose Containers > Settings, then click Container System.
2. Under Location, click Change.
3. Choose the folder where Containers stores its data, then click Choose.

The change takes effect the next time the container system starts. To go back to the default folder, click Reset. You can change the storage location only while the container system is stopped: while it runs, the Container System pane asks you to stop it first.

> Important: Containers only finds the data in the current storage location. Data in the previous location isn't moved or deleted.

## See Also

- <doc:ManagingVolumes>
