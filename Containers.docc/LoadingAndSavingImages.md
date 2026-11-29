# Loading and saving images

Move images between Macs, or share them without a registry, using tar archives.

## Overview

You can save any image in your library as an OCI tar archive, and load images from an archive into your library. This is useful for sharing an image with someone, or for keeping a copy of an image outside Containers.

### Load an image from a tar archive

1. In the Images section of the dashboard, click the Add button in the toolbar.
2. Select Load from Tar, then click Next.
3. Choose the tar archive that contains the image.
4. Click Create.

If the archive contains paths that Containers rejects, the load fails. To load the images anyway, select Force load before you click Create.

### Save an image as a tar archive

1. In the Images section of the dashboard, double-click the image to open its details.
2. Click Save in the toolbar.
3. If the image has variants for several platforms, choose the one to save.
4. Choose where to save the archive, then click Save.

## See Also

- <doc:PullingAnImage>
- <doc:BuildingAnImageFromADockerfile>
- <doc:ViewingDetails>
