# Pulling an image

Download an image from a registry and add it to your library.

## Overview

An image bundles an app with everything it needs to run, in a package that runs the same way on any machine. Containers works with images in the OCI format, which is the standard most registries use.

### Pull an image from a registry

1. In the Images section of the dashboard, click the Add button in the toolbar.
2. Select Pull from Registry, then click Next.
3. Choose a registry.
4. In Image name, enter the name of the image, such as `nginx` or `redis`. As you type, Containers suggests matching images. Before you type, it shows images that are popular on the registry.
5. Optionally, enter a tag, such as `latest` or `1.0`. Containers suggests the tags the image has.
6. Optionally, choose a platform. Leave it set to Any to pull the variant for your Mac.
7. Click Create.

The image appears in the Images section, and its row shows the progress of the download.

![A screenshot of the options for pulling an image from a registry, with images that are popular on Docker Hub, such as nginx, memcached and postgres, at the top, and the Registry, Image name, Tag and Platform options below them.](pull-image)

> Tip: If a registry limits how many requests you can make, Containers stops showing suggestions for a short while. You can still pull an image by typing its full name.

### Choose a platform

Many images come in several variants, one for each processor architecture. Your Mac runs `arm64` images natively. It can also run `amd64` images by translating them with Rosetta, which is slower.

## See Also

- <doc:BuildingAnImageFromADockerfile>
- <doc:LoadingAndSavingImages>
- <doc:RunningAContainer>
