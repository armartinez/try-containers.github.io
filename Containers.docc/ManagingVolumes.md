# Managing volumes

Create volumes to store data that outlasts the containers using it.

## Overview

A volume is storage that Containers manages for you. Unlike a container's own filesystem, a volume keeps its data when you delete the container, and you can attach it to another container later. Use volumes for data such as databases.

### Create a volume

1. In the Volumes section of the dashboard, click the Add button in the toolbar.
2. Configure the volume in the General and Options tabs. Only the name is required.
3. Click Create.

To use the volume, attach it when you create a container. For more information, see <doc:RunningAContainer>.

![A screenshot of the sheet for creating a volume, with the name db-data and a maximum size of 20 GB.](create-volume)

### Configure the volume

The options are grouped in two tabs, the same way the sheet shows them.

#### General

- term Name: The volume's name. Names start with a letter or number, and can contain only letters, numbers, underscores, periods and hyphens.
- term Size: The volume's maximum size, in the unit you choose. Disk space is used as data is written, not reserved when you create the volume.

#### Options

- term Labels: Keys and values that help you organize your volumes.
- term Driver Options: Keys and values passed to the volume's driver.

### Review a volume

The Volumes section shows whether each volume is in use by a container. Double-click a volume to see its details. For more information, see <doc:ViewingDetails>.

### Delete a volume

Select one or more volumes, then click Delete in the toolbar.

> Important: Deleting a volume deletes all the data in it.

## See Also

- <doc:RunningAContainer>
